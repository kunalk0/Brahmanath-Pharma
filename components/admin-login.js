"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      setLoading(false);
      setMessage(result.error || "Could not sign in.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="admin-shell">
      <div className="container">
        <form className="panel" onSubmit={handleSubmit} style={{ maxWidth: 520, margin: "4rem auto" }}>
          <p className="eyebrow">Admin Access</p>
          <h1>Brahmanath Pharma admin login</h1>
          <p>Use the credentials from `ADMIN_EMAIL` and `ADMIN_PASSWORD` to manage products and review orders.</p>
          <input name="email" type="email" placeholder="Admin email" required />
          <input name="password" type="password" placeholder="Admin password" required />
          <button className="button button--primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <p className="form-message">{message}</p>
        </form>
      </div>
    </main>
  );
}
