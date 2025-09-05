"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stepper } from "@/components/stepper"
import { DoctorSelection } from "@/components/booking/doctor-selection"
import { TimeSelection } from "@/components/booking/time-selection"
import { DocumentsInfo } from "@/components/booking/documents-info"
import { BookingConfirmation } from "@/components/booking/booking-confirmation"
import { Calendar, Clock, FileText, CheckCircle, Shield } from "lucide-react"
import Link from "next/link"

const steps = [
  { id: 1, title: "Həkim seç", icon: Calendar },
  { id: 2, title: "Vaxt seç", icon: Clock },
  { id: 3, title: "Sənədlər", icon: FileText },
  { id: 4, title: "Təsdiq", icon: CheckCircle },
]

export default function BookingPage() {
  const { data: session, status } = useSession()
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    serviceId: searchParams.get("service") || "",
    doctorId: searchParams.get("doctor") || "",
    slotId: "",
    selectedDate: "",
    selectedTime: "",
    notes: "",
  })

  // Redirect to login if not authenticated
  if (status === "loading") {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">Yüklənir...</div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Giriş tələb olunur</CardTitle>
            <CardDescription>Qəbul almaq üçün hesabınıza daxil olmalısınız</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full bg-green-600 hover:bg-green-700">
              <Link href="/giris">Daxil ol</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/qeydiyyat">Qeydiyyatdan keç</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateBookingData = (data: Partial<typeof bookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }))
  }

  // Show social benefits banner if user has benefits
  const hasSocialBenefits = session.user.isQazi || session.user.hasDisability || session.user.hasSocialAid

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Qəbul al</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Həkimimizə qəbul almaq üçün aşağıdakı addımları izləyin</p>
      </div>

      {/* Social Benefits Banner */}
      {hasSocialBenefits && (
        <div className="mb-8">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-900">Sosial endirim tətbiq ediləcək</h3>
                  <p className="text-sm text-blue-700">Statusunuza görə xidmət haqqında endirim alacaqsınız</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Stepper */}
      <div className="mb-8">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto">
        {currentStep === 1 && (
          <DoctorSelection
            selectedServiceId={bookingData.serviceId}
            selectedDoctorId={bookingData.doctorId}
            onSelect={(doctorId, serviceId) => {
              updateBookingData({ doctorId, serviceId })
              handleNext()
            }}
          />
        )}

        {currentStep === 2 && (
          <TimeSelection
            doctorId={bookingData.doctorId}
            selectedSlotId={bookingData.slotId}
            onSelect={(slotId, date, time) => {
              updateBookingData({ slotId, selectedDate: date, selectedTime: time })
              handleNext()
            }}
            onBack={handlePrevious}
          />
        )}

        {currentStep === 3 && (
          <DocumentsInfo serviceId={bookingData.serviceId} onContinue={handleNext} onBack={handlePrevious} />
        )}

        {currentStep === 4 && (
          <BookingConfirmation bookingData={bookingData} userHasBenefits={hasSocialBenefits} onBack={handlePrevious} />
        )}
      </div>
    </div>
  )
}
