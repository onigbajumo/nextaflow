import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  sendUserConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";

const PLAN_AMOUNTS: Record<string, string> = {
  STARTER: "₦50,000",
  GROWTH: "₦100,000",
  PRO: "₦150,000",
};

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  // Verify the webhook signature
  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY!)
    .update(body)
    .digest("hex");

  if (hash !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(body);

  if (event.event === "charge.success") {
    const tx = event.data;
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
  }

  return NextResponse.json({ received: true });
}
