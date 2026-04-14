import { NextRequest, NextResponse } from "next/server";
import { sendAdminNotificationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const { planName, customerName, customerEmail, customerPhone, customerAddress, amount, paymentLink } =
      await req.json();

    // Notify admin that a customer has initiated payment
    await sendAdminNotificationEmail({
      name: customerName,
      email: customerEmail,
      phone: customerPhone,
      address: customerAddress,
      plan: planName,
      amount,
      gateway: "Payment Link (USD)",
    });

    return NextResponse.json({ url: paymentLink });
  } catch (error) {
    console.error("Capture lead error:", error);
    // Even if email fails, still return the payment link so the user isn't blocked
    return NextResponse.json({ url: null, error: "Lead capture failed" }, { status: 500 });
  }
}
