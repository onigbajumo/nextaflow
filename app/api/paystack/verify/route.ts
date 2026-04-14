import { NextRequest, NextResponse } from "next/server";
import {
  sendUserConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";

const PLAN_AMOUNTS: Record<string, string> = {
  STARTER: "₦50,000",
  GROWTH: "₦100,000",
  PRO: "₦150,000",
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference");

  if (!reference) {
    return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const data = await response.json();

    if (!data.status || data.data?.status !== "success") {
      return NextResponse.json({ verified: false }, { status: 400 });
    }

    const tx = data.data;
    const fields = tx.metadata?.custom_fields || [];

    const getField = (name: string) =>
      fields.find((f: { variable_name: string; value: string }) => f.variable_name === name)?.value || "N/A";

    const planName = getField("planName");

    const customer = {
      name: getField("customerName"),
      email: tx.customer.email,
      phone: getField("customerPhone"),
      address: getField("customerAddress"),
      plan: planName,
      amount: PLAN_AMOUNTS[planName?.toUpperCase()] || "₦50,000",
      gateway: "Paystack",
    };

    await Promise.all([
      sendUserConfirmationEmail(customer),
      sendAdminNotificationEmail(customer),
    ]);

    return NextResponse.json({ verified: true, plan: planName });
  } catch (error) {
    console.error("Paystack verify error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
