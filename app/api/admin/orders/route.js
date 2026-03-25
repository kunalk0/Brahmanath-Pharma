import { cookies } from "next/headers";
import authModule from "../../../../lib/auth";
import dbModule from "../../../../lib/db";

export async function GET() {
  const { verifySessionToken, COOKIE_NAME } = authModule;
  const { getOrders } = dbModule;
  const store = await cookies();
  const session = verifySessionToken(store.get(COOKIE_NAME)?.value);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return Response.json({ orders: getOrders() });
}
