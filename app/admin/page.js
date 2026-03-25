import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import authModule from "../../lib/auth";
import dbModule from "../../lib/db";
import AdminDashboard from "../../components/admin-dashboard";

export default async function AdminPage() {
  const { COOKIE_NAME, verifySessionToken } = authModule;
  const { getAllProducts, getOrders } = dbModule;
  const store = await cookies();
  const session = verifySessionToken(store.get(COOKIE_NAME)?.value);

  if (!session) {
    redirect("/admin/login");
  }

  return <AdminDashboard initialProducts={getAllProducts()} initialOrders={getOrders()} adminEmail={session.email} />;
}
