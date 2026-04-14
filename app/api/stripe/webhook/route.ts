import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import {
  sendUserConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";

const PLAN_AMOUNTS: Record<string, string> = {
  STARTER: "$97",
  GROWTH: "$197",
  PRO: "$297",
};

export async function POST(req: NextRequest) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig!,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status === "paid") {
      const { customerName, customerEmail, customerPhone, customerAddress, planName } =
        session.metadata || {};

      if (customerEmail && planName) {
        const customer = {
          name: customerName || "Customer",
          email: customerEmail,
          phone: customerPhone || "N/A",
          address: customerAddress || "N/A",
          plan: planName,
          amount: PLAN_AMOUNTS[planName?.toUpperCase()] || "$97",
          gateway: "Stripe",
        };

        await Promise.all([
          sendUserConfirmationEmail(customer),
          sendAdminNotificationEmail(customer),
        ]);
      }
    }
  }

  return NextResponse.json({ received: true });
}
