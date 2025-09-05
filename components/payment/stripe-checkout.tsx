"use client"

import type React from "react"

import { useState } from "react"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CheckoutFormProps {
  appointmentId: string
  amount: number
  onSuccess: () => void
  onError: (error: string) => void
}

function CheckoutForm({ appointmentId, amount, onSuccess, onError }: CheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsProcessing(true)

    try {
      // Create payment intent
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appointmentId,
          amount,
        }),
      })

      const { clientSecret, error } = await response.json()

      if (error) {
        onError(error)
        return
      }

      // Confirm payment
      const cardElement = elements.getElement(CardElement)
      const { error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement!,
        },
      })

      if (confirmError) {
        onError(confirmError.message || "Ödəniş zamanı xəta baş verdi")
      } else {
        onSuccess()
      }
    } catch (error) {
      onError("Ödəniş zamanı xəta baş verdi")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Kart Məlumatları</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 border rounded-lg">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#424770",
                    "::placeholder": {
                      color: "#aab7c4",
                    },
                  },
                },
              }}
            />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={!stripe || isProcessing} className="w-full bg-green-600 hover:bg-green-700">
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Ödəniş edilir...
          </>
        ) : (
          `${amount} AZN Ödə`
        )}
      </Button>
    </form>
  )
}

interface StripeCheckoutProps {
  appointmentId: string
  amount: number
  onSuccess: () => void
  onError: (error: string) => void
}

export default function StripeCheckout({ appointmentId, amount, onSuccess, onError }: StripeCheckoutProps) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm appointmentId={appointmentId} amount={amount} onSuccess={onSuccess} onError={onError} />
    </Elements>
  )
}
