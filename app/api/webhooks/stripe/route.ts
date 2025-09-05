import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma"
import type Stripe from "stripe"

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("stripe-signature")!

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error("Webhook signature verification failed:", err)
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent

        // Update appointment status and create payment record
        const appointmentId = paymentIntent.metadata.appointmentId
        const userId = paymentIntent.metadata.userId

        if (appointmentId && userId) {
          await prisma.$transaction([
            // Update appointment status
            prisma.appointment.update({
              where: { id: appointmentId },
              data: { status: "CONFIRMED" },
            }),
            // Create payment record
            prisma.payment.create({
              data: {
                appointmentId: appointmentId,
                userId: userId,
                amount: paymentIntent.amount / 100, // Convert from cents
                currency: paymentIntent.currency.toUpperCase(),
                stripePaymentIntentId: paymentIntent.id,
                status: "COMPLETED",
              },
            }),
          ])
        }
        break

      case "payment_intent.payment_failed":
        const failedPayment = event.data.object as Stripe.PaymentIntent
        const failedAppointmentId = failedPayment.metadata.appointmentId

        if (failedAppointmentId) {
          // Update appointment status to failed
          await prisma.appointment.update({
            where: { id: failedAppointmentId },
            data: { status: "CANCELLED" },
          })
        }
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }
}
