import dbModule from "../../../lib/db";

export async function POST(request) {
  const { createOrder } = dbModule;
  const payload = await request.json();

  if (!payload.customer?.name || !payload.customer?.phone || !payload.customer?.email || !payload.items?.length) {
    return Response.json({ error: "Customer details and at least one cart item are required." }, { status: 400 });
  }

  const order = createOrder({
    customer: payload.customer,
    items: payload.items,
    total: payload.total || 0,
    paymentMethod: "enquiry",
    status: "new"
  });

  return Response.json({ order });
}
