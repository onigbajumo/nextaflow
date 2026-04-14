import { NextRequest, NextResponse } from "next/server";

const PLAN_AMOUNTS: Record<string, number> = {
  STARTER: 50000,
  GROWTH: 100000,
  PRO: 150000,
};

export async function POST(req: NextRequest) {
  try {
    const { planName, customerName, customerEmail, customerPhone, customerAddress } =
      await req.json();

    const amount = PLAN_AMOUNTS[planName?.toUpperCase()];
    if (!amount) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const reference = `NF-${planName.toUpperCase()}-${Date.now()}`;

    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: customerEmail,
        amount: amount * 100, // Paystack expects amount in kobo
        currency: "NGN",
        reference,
        callback_url: `${baseUrl}/payment/success?plan=${planName}&gateway=paystack`,
        metadata: {
          custom_fields: [
            { display_name: "Full Name", variable_name: "customerName", value: customerName },
            { display_name: "Phone", variable_name: "customerPhone", value: customerPhone },
            { display_name: "Address", variable_name: "customerAddress", value: customerAddress },
            { display_name: "Plan", variable_name: "planName", value: planName },
          ],
        },
      }),
    });

    const data = await response.json();

    if (!data.status || !data.data?.authorization_url) {
      console.error("Paystack error:", data);
      return NextResponse.json(
        { error: "Failed to initialize payment" },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: data.data.authorization_url });
  } catch (error) {
    console.error("Paystack checkout error:", error);
    return NextResponse.json(
      { error: "Failed to initialize payment" },
      { status: 500 }
    );
  }
}
