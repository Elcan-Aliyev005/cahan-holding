"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contactSchema } from "@/lib/validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type ContactForm = {
  name: string
  email: string
  message: string
}

const clinics = [
  {
    name: "Mərkəzi Klinika",
    address: "Bakı şəhəri, Nəsimi rayonu, Azadlıq prospekti 123",
    phone: "+994 12 555-55-55",
    email: "merkezi@azmedical.az",
    hours: "Bazar ertəsi - Şənbə: 08:00-20:00, Bazar: 09:00-17:00",
  },
  {
    name: "Yasamal Filialı",
    address: "Bakı şəhəri, Yasamal rayonu, Şərifzadə küçəsi 45",
    phone: "+994 12 444-44-44",
    email: "yasamal@azmedical.az",
    hours: "Bazar ertəsi - Cümə: 09:00-18:00, Həftə sonu bağlı",
  },
  {
    name: "Nərimanov Filialı",
    address: "Bakı şəhəri, Nərimanov rayonu, Təbriz küçəsi 67",
    phone: "+994 12 333-33-33",
    email: "nerimanov@azmedical.az",
    hours: "Bazar ertəsi - Şənbə: 08:30-19:00, Bazar: 10:00-16:00",
  },
]

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactForm) => {
    setIsLoading(true)

    try {
      // TODO: Implement contact form submission
      // For now, just simulate the process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setIsSubmitted(true)
      reset()
      toast({
        title: "Mesaj göndərildi",
        description: "Mesajınız uğurla göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.",
      })
    } catch (error) {
      setError("root", {
        message: "Mesaj göndərilməsində xəta baş verdi",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Əlaqə</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Bizimlə əlaqə saxlayın. Suallarınızı cavablandırmaq və sizə kömək etmək üçün buradayıq.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Bizə yazın</CardTitle>
              <CardDescription>Suallarınızı və ya təkliflərinizi bizə göndərin</CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Mesajınız göndərildi!</h3>
                  <p className="text-gray-600 mb-4">Tezliklə sizinlə əlaqə saxlayacağıq.</p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Yeni mesaj göndər
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ad və Soyad</Label>
                    <Input
                      id="name"
                      placeholder="Adınızı və soyadınızı daxil edin"
                      {...register("name")}
                      className={errors.name ? "border-red-500" : ""}
                    />
                    {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-poçt ünvanı</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      {...register("email")}
                      className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mesaj</Label>
                    <Textarea
                      id="message"
                      placeholder="Mesajınızı buraya yazın..."
                      rows={5}
                      {...register("message")}
                      className={errors.message ? "border-red-500" : ""}
                    />
                    {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
                  </div>

                  {errors.root && (
                    <Alert variant="destructive">
                      <AlertDescription>{errors.root.message}</AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Göndərilir...
                      </>
                    ) : (
                      "Mesaj göndər"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Clinic Information */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Klinikalarımız</h2>

          {clinics.map((clinic, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{clinic.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Ünvan</p>
                    <p className="text-sm text-gray-600">{clinic.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">Telefon</p>
                    <p className="text-sm text-gray-600">{clinic.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">E-poçt</p>
                    <p className="text-sm text-gray-600">{clinic.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">İş saatları</p>
                    <p className="text-sm text-gray-600">{clinic.hours}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Emergency Contact */}
          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Təcili Yardım
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-700 font-semibold text-lg">103</p>
              <p className="text-red-600 text-sm">Təcili tibbi yardım üçün 24/7 əlçatan</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Xəritədə yerləşmə</h2>
        <Card>
          <CardContent className="p-0">
            <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Xəritə burada göstəriləcək</p>
                <p className="text-sm">Google Maps inteqrasiyası</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
