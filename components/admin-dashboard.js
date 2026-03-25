"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function AdminDashboard({ initialProducts, initialOrders, adminEmail }) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [orders] = useState(initialOrders);
  const [message, setMessage] = useState("");

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleUpdate(product) {
    const response = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    const payload = await response.json();

    if (!response.ok) {
      setMessage(payload.error || "Could not update product.");
      return;
    }

    setProducts(payload.products);
    setMessage(`Updated ${product.name}`);
  }

  return (
    <main className="admin-shell">
      <div className="container admin-grid">
        <div className="panel">
          <p className="eyebrow">Signed in</p>
          <div className="section__head">
            <div>
              <h1 style={{ margin: 0 }}>Admin dashboard</h1>
              <p>{adminEmail}</p>
            </div>
            <button className="button button--secondary" type="button" onClick={handleLogout}>
              Log out
            </button>
          </div>
          <p className="form-message">{message}</p>
        </div>

        <div className="admin-layout">
          <section className="panel">
            <p className="eyebrow">Products</p>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>MOQ</th>
                  <th>Active</th>
                  <th>Save</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 20).map((product) => (
                  <AdminProductRow key={product.id} product={product} onSave={handleUpdate} />
                ))}
              </tbody>
            </table>
          </section>

          <section className="panel">
            <p className="eyebrow">Orders</p>
            <div className="stack">
              {orders.length === 0 && <p>No orders yet.</p>}
              {orders.map((order) => (
                <article className="panel" key={order.id}>
                  <strong>{order.id}</strong>
                  <p>
                    {order.customer.name} | {order.customer.intent}
                  </p>
                  <p>
                    {order.customer.phone} | {order.customer.email}
                  </p>
                  <p>
                    {money.format(order.total)} | {order.paymentMethod} | {order.status}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function AdminProductRow({ product, onSave }) {
  const [draft, setDraft] = useState(product);

  return (
    <tr>
      <td>{product.name}</td>
      <td>
        <input
          value={draft.price}
          onChange={(event) => setDraft({ ...draft, price: event.target.value })}
          style={{ minWidth: 90 }}
        />
      </td>
      <td>
        <input value={draft.moq} onChange={(event) => setDraft({ ...draft, moq: event.target.value })} />
      </td>
      <td>
        <input
          type="checkbox"
          checked={draft.active}
          onChange={(event) => setDraft({ ...draft, active: event.target.checked })}
        />
      </td>
      <td>
        <button className="button button--secondary" type="button" onClick={() => onSave(draft)}>
          Save
        </button>
      </td>
    </tr>
  );
}
