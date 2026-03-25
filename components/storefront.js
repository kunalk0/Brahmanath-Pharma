"use client";

import Script from "next/script";
import { useMemo, useState } from "react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function Storefront({ initialProducts, siteContent }) {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [formState, setFormState] = useState({ loading: false, message: "" });
  const [paymentMode, setPaymentMode] = useState("enquiry");

  const categories = ["All", ...siteContent.categories.map((item) => item.name)];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const byCategory = category === "All" || product.category === category;
      const haystack = `${product.name} ${product.category}`.toLowerCase();
      return byCategory && (!search || haystack.includes(search.toLowerCase()));
    });
  }, [category, search, initialProducts]);

  const featuredProducts = initialProducts.filter((product) => product.featured).slice(0, 4);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }

      return [...current, { id: product.id, name: product.name, image: product.image, price: product.price, quantity: 1 }];
    });
  }

  function updateQuantity(id, delta) {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!cart.length) {
      setFormState({ loading: false, message: "Add at least one product to cart first." });
      return;
    }

    const formData = new FormData(form);
    const customer = Object.fromEntries(formData.entries());

    setFormState({ loading: true, message: paymentMode === "razorpay" ? "Creating Razorpay order..." : "Submitting enquiry..." });

    const endpoint = paymentMode === "razorpay" ? "/api/checkout/razorpay" : "/api/orders";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer,
        items: cart,
        total
      })
    });

    const payload = await response.json();

    if (!response.ok) {
      setFormState({ loading: false, message: payload.error || "Could not complete checkout." });
      return;
    }

    if (payload.checkout?.enabled) {
      const options = {
        key: payload.checkout.key,
        amount: payload.checkout.amount,
        currency: payload.checkout.currency,
        name: siteContent.brand.name,
        description: "Brahmanath Pharma order payment",
        order_id: payload.checkout.razorpayOrderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone
        },
        theme: {
          color: "#1f5b48"
        },
        handler: function (result) {
          setFormState({
            loading: false,
            message: `Razorpay order created. Payment ID: ${result.razorpay_payment_id}`
          });
          setCart([]);
          form.reset();
        }
      };

      if (window.Razorpay) {
        const checkout = new window.Razorpay(options);
        checkout.open();
      } else {
        setFormState({ loading: false, message: "Razorpay script did not load." });
      }

      return;
    }

    setFormState({ loading: false, message: `Order saved successfully. Reference: ${payload.order.id}` });
    setCart([]);
    form.reset();
  }

  return (
    <main className="store-shell">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      <section className="hero">
        <div
          className="hero__backdrop"
          style={{
            backgroundImage: `linear-gradient(100deg, rgba(16, 31, 25, 0.84), rgba(16, 31, 25, 0.4)), url('${siteContent.heroSlides[0].image}')`
          }}
        />
        <header className="nav container">
          <div className="nav__brand">
            <img src={siteContent.brand.logoUrl} alt="Brahmanath Pharma logo" />
            <div>
              <strong>{siteContent.brand.shortName}</strong>
              <span>Next.js commerce build</span>
            </div>
          </div>
          <nav className="nav__links">
            <a href="#catalog">Catalog</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
            <a href="/admin/login">Admin</a>
          </nav>
        </header>

        <div className="container hero__content">
          <div>
            <p className="eyebrow">{siteContent.heroSlides[0].eyebrow}</p>
            <h1>{siteContent.heroSlides[0].title}</h1>
            <p className="hero__text">{siteContent.heroSlides[0].text}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#catalog">
                Explore Products
              </a>
              <a className="button button--ghost" href="/admin/login">
                Admin Login
              </a>
            </div>
          </div>

          <aside className="glass-card">
            <p className="eyebrow">Brand Data Imported</p>
            <h2>{siteContent.metrics[0].value} products seeded into SQLite</h2>
            <ul className="metric-list">
              {siteContent.metrics.map((metric) => (
                <li key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section container">
        <div className="grid grid--about">
          <article className="panel panel--story">
            <p className="eyebrow">{siteContent.about.title}</p>
            <h2>{siteContent.about.title}</h2>
            <p>{siteContent.about.intro}</p>
            <p>{siteContent.about.body}</p>
          </article>
          <div className="stack">
            {siteContent.featureHighlights.map((feature) => (
              <article className="panel" key={feature.title}>
                <p className="eyebrow">Feature</p>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="catalog">
        <div className="section__head">
          <div>
            <p className="eyebrow">Catalog</p>
            <h2>Database-backed product storefront</h2>
          </div>
          <div className="catalog-tools">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" />
            <div className="chip-row">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`chip ${item === category ? "chip--active" : ""}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <article
              className="featured-card"
              key={product.id}
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(21, 61, 48, 0.22), rgba(21, 61, 48, 0.84)), url('${product.image}')`
              }}
            >
              <p className="eyebrow">{product.category}</p>
              <h3>{product.name}</h3>
              <p>{product.shortDescription}</p>
            </article>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-card__image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-card__body">
                <p className="product-card__category">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.shortDescription}</p>
                <div className="product-card__meta">
                  <strong>{money.format(product.price)}</strong>
                  <span>{product.pack}</span>
                </div>
                <button className="button button--secondary" type="button" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">Manufacturing</p>
              <h2>Partner-ready services and business models</h2>
            </div>
          </div>

          <div className="service-grid" id="services">
            {siteContent.manufacturingServices.map((service) => (
              <article className="panel" key={service.title}>
                <img className="service-image" src={service.image} alt={service.title} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>

          <div className="business-grid">
            {siteContent.businessModels.map((model) => (
              <article className="panel" key={model.title}>
                <p className="eyebrow">Model</p>
                <h3>{model.title}</h3>
                <p>{model.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="contact-layout" id="contact">
          <article className="panel panel--story">
            <p className="eyebrow">Contact</p>
            <h2>{siteContent.brand.name}</h2>
            <p>{siteContent.brand.officeAddress}</p>
            <p>{siteContent.brand.manufacturingAddress}</p>
            <p>{siteContent.brand.email}</p>
            <p>{siteContent.brand.supportPhone.join(", ")}</p>
          </article>

          <form className="panel checkout-form" onSubmit={handleSubmit}>
            <div className="checkout-form__header">
              <div>
                <p className="eyebrow">Checkout</p>
                <h3>Cart total: {money.format(total)}</h3>
              </div>
              <strong>{cartCount} items</strong>
            </div>

            <div className="cart-list">
              {!cart.length && <p>Your cart is empty.</p>}
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <strong>{item.name}</strong>
                    <p>{money.format(item.price)}</p>
                  </div>
                  <div className="qty-controls">
                    <button type="button" onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <input name="name" placeholder="Full name" required />
            <input name="phone" placeholder="Phone" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="city" placeholder="City / State" required />
            <select name="intent" required>
              <option value="">Select intent</option>
              <option value="Retail order">Retail order</option>
              <option value="Manufacturing enquiry">Manufacturing enquiry</option>
              <option value="Dealership enquiry">Dealership enquiry</option>
            </select>
            <textarea name="notes" rows={4} placeholder="Pack size, MOQ, or payment note" />

            <div className="payment-toggle">
              <label>
                <input
                  type="radio"
                  name="paymentMode"
                  checked={paymentMode === "enquiry"}
                  onChange={() => setPaymentMode("enquiry")}
                />
                Submit enquiry
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentMode"
                  checked={paymentMode === "razorpay"}
                  onChange={() => setPaymentMode("razorpay")}
                />
                Pay with Razorpay
              </label>
            </div>

            <button className="button button--primary" type="submit" disabled={formState.loading}>
              {formState.loading ? "Please wait..." : paymentMode === "razorpay" ? "Continue to Razorpay" : "Submit order"}
            </button>
            <p className="form-message">{formState.message}</p>
          </form>
        </div>
      </section>
    </main>
  );
}
