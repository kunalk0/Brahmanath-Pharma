import { cookies } from "next/headers";
import authModule from "../../../../lib/auth";
import dbModule from "../../../../lib/db";

export async function GET() {
  const { verifySessionToken, COOKIE_NAME } = authModule;
  const { getAllProducts } = dbModule;
  const store = await cookies();
  const session = verifySessionToken(store.get(COOKIE_NAME)?.value);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return Response.json({ products: getAllProducts() });
}

export async function PATCH(request) {
  const { verifySessionToken, COOKIE_NAME } = authModule;
  const { getAllProducts, updateProduct } = dbModule;
  const store = await cookies();
  const session = verifySessionToken(store.get(COOKIE_NAME)?.value);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();

  if (!payload.id) {
    return Response.json({ error: "Product id is required." }, { status: 400 });
  }

  updateProduct({
    id: payload.id,
    price: Number(payload.price || 0),
    moq: payload.moq || "",
    pack: payload.pack || "",
    active: Boolean(payload.active)
  });

  return Response.json({ ok: true, products: getAllProducts() });
}
