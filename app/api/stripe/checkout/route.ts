import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const PLAN_PRICES: Record<string, number> = {
  STARTER: 9700,
  GROWTH: 19700,
  PRO: 29700,
};

export async function POST(req: NextRequest) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    const { planName, customerName, customerEmail, customerPhone, customerAddress } =
      await req.json();

    const amount = PLAN_PRICES[planName?.toUpperCase()];
    if (!amount) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      line_items: [
        {
          price_data: {
            currency: "usd",
            recurring: { interval: "month" },
            product_data: {
              name: `Nextaflow ${planName} Plan`,
              description: `Monthly subscription — ${planName} plan`,
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      customer_email: customerEmail,
      metadata: {
        customerName,
        customerEmail,
        customerPhone,
        customerAddress,
        planName,
      },
      success_url: `${baseUrl}/payment/success?plan=${planName}&gateway=stripe&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/payment/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
