"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, FileText, CreditCard, ArrowLeft, CheckCircle, Shield, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import StripeCheckout from "@/components/payment/stripe-checkout"

interface BookingData {
  serviceId: string
  doctorId: string
  slotId: string
  selectedDate: string
  selectedTime: string
  notes: string
}

interface BookingConfirmationProps {
  bookingData: BookingData
  userHasBenefits: boolean
  onBack: () => void
}

// Mock data - in real app, this would come from API
const mockData = {
  services: {
    "1": { title: "Ümumi Terapiya", price: 25 },
    "2": { title: "Pediatriya", price: 20 },
    "3": { title: "Kardiologiya", price: 40 },
  },
  doctors: {
    "1": { name: "Dr. Leyla Həsənova", specialty: "Terapevt" },
    "2": { name: "Dr. Rəşad Quliyev", specialty: "Pediatr" },
    "3": { name: "Dr. Səbinə Əliyeva", specialty: "Kardioloq" },
  },
}

export function BookingConfirmation({ bookingData, userHasBenefits, onBack }: BookingConfirmationProps) {
  const [notes, setNotes] = useState(bookingData.notes)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [appointmentId, setAppointmentId] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const service = mockData.services[bookingData.serviceId as keyof typeof mockData.services]
  const doctor = mockData.doctors[bookingData.doctorId as keyof typeof mockData.doctors]

  const originalPrice = service?.price || 0
  const discountPercent = userHasBenefits ? 25 : 0
  const discountAmount = (originalPrice * discountPercent) / 100
  const finalPrice = originalPrice - discountAmount

  const handleConfirmBooking = async () => {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          serviceId: bookingData.serviceId,
          doctorId: bookingData.doctorId,
          slotId: bookingData.slotId,
          selectedDate: bookingData.selectedDate,
          selectedTime: bookingData.selectedTime,
          notes,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create appointment")
      }

      const { appointmentId: newAppointmentId } = await response.json()
      setAppointmentId(newAppointmentId)
      setShowPayment(true)

      toast({
        title: "Qəbul yaradıldı",
        description: "İndi ödənişi tamamlayın.",
      })
    } catch (error) {
      toast({
        title: "Xəta baş verdi",
        description: "Qəbul yaradılmasında xəta baş verdi. Yenidən cəhd edin.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePaymentSuccess = () => {
    toast({
      title: "Ödəniş uğurlu!",
      description: "Qəbulunuz təsdiqləndi.",
    })
    router.push("/odenis/ugur")
  }

  const handlePaymentError = (error: string) => {
    toast({
      title: "Ödəniş xətası",
      description: error,
      variant: "destructive",
    })
    router.push("/odenis/xeta")
  }

  if (showPayment && appointmentId) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ödənişi tamamlayın</h2>
          <p className="text-gray-600">Qəbulunuzu təsdiqləmək üçün ödənişi tamamlayın</p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Ödəniş məlumatları</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Xidmət:</span>
                  <span className="font-medium">{service?.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Həkim:</span>
                  <span className="font-medium">{doctor?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tarix:</span>
                  <span className="font-medium">{new Date(bookingData.selectedDate).toLocaleDateString("az-AZ")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Saat:</span>
                  <span className="font-medium">{bookingData.selectedTime}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Yekun:</span>
                  <span className="text-green-600">{finalPrice} AZN</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <StripeCheckout
            appointmentId={appointmentId}
            amount={finalPrice}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />

          <Button variant="outline" onClick={() => setShowPayment(false)} className="w-full mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Geri
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Qəbulu təsdiqləyin</h2>
        <p className="text-gray-600">Məlumatları yoxlayın və qəbulu təsdiqləyin</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Details */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Qəbul məlumatları
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Həkim:</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{doctor?.name}</div>
                  <div className="text-sm text-gray-500">{doctor?.specialty}</div>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Xidmət:</span>
                </div>
                <div className="font-medium">{service?.title}</div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Tarix:</span>
                </div>
                <div className="font-medium">
                  {new Date(bookingData.selectedDate).toLocaleDateString("az-AZ", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Saat:</span>
                </div>
                <div className="font-medium">{bookingData.selectedTime}</div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Əlavə qeydlər</CardTitle>
              <CardDescription>Həkimə çatdırmaq istədiyiniz əlavə məlumat</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="notes">Qeydlər (ixtiyari)</Label>
                <Textarea
                  id="notes"
                  placeholder="Şikayətləriniz, əvvəlki xəstəliklər və ya digər vacib məlumatlar..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Summary */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Ödəniş məlumatları
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Xidmət haqqı:</span>
                <span className="font-medium">{originalPrice} AZN</span>
              </div>

              {userHasBenefits && (
                <>
                  <div className="flex items-center justify-between text-green-600">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <span className="text-sm">Sosial endirim ({discountPercent}%):</span>
                    </div>
                    <span className="font-medium">-{discountAmount} AZN</span>
                  </div>
                  <Separator />
                </>
              )}

              <div className="flex items-center justify-between text-lg font-bold">
                <span>Yekun məbləğ:</span>
                <span className="text-green-600">{finalPrice} AZN</span>
              </div>

              {userHasBenefits && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <Shield className="h-4 w-4" />
                    <span className="text-sm font-medium">Sosial endirim tətbiq edildi</span>
                  </div>
                  <p className="text-xs text-green-700 mt-1">Statusunuza görə {discountPercent}% endirim alırsınız</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Important Notes */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-800">Vacib məlumatlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-blue-700">
              <ul className="space-y-1">
                <li>• Qəbuldan 15 dəqiqə əvvəl gəlin</li>
                <li>• Tələb olunan sənədləri gətirməyi unutmayın</li>
                <li>• Ləğv etmək üçün ən azı 2 saat əvvəl xəbər verin</li>
                <li>• Gecikmə halında qəbul ləğv edilə bilər</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Geri
        </Button>
        <Button className="bg-green-600 hover:bg-green-700" onClick={handleConfirmBooking} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Təsdiqlənir...
            </>
          ) : (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              Qəbulu təsdiqlə
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
