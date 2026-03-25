import Razorpay from "razorpay";
import dbModule from "../../../../lib/db";

export async function POST(request) {
  const { createOrder } = dbModule;
  const payload = await request.json();
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return Response.json(
      { error: "Razorpay keys are missing. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your environment." },
      { status: 400 }
    );
  }

  if (!payload.customer?.name || !payload.items?.length || !payload.total) {
    return Response.json({ error: "Customer details, items, and total are required." }, { status: 400 });
  }

  const razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });

  const razorpayOrder = await razorpay.orders.create({
    amount: Number(payload.total) * 100,
    currency: "INR",
    receipt: `brahmanath_${Date.now()}`
  });

  const order = createOrder({
    customer: payload.customer,
    items: payload.items,
    total: payload.total,
    paymentMethod: "razorpay",
    status: "payment_pending",
    razorpayOrderId: razorpayOrder.id
  });

  return Response.json({
    order,
    checkout: {
      enabled: true,
      key: keyId,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      razorpayOrderId: razorpayOrder.id
    }
  });
}
