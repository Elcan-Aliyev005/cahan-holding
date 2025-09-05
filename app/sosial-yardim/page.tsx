import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, Heart, Users, Gift, Percent, CheckCircle, Phone, Calendar } from "lucide-react"
import Link from "next/link"

const benefits = [
  {
    icon: Percent,
    title: "30% endirim",
    description: "Bütün tibbi xidmətlərdə 30% endirim",
    category: "Qazi",
  },
  {
    icon: Heart,
    title: "25% endirim",
    description: "Müayinə və analiz xidmətlərində 25% endirim",
    category: "Əlillik",
  },
  {
    icon: Gift,
    title: "20% endirim",
    description: "Seçilmiş xidmətlərdə 20% endirim",
    category: "Sosial yardım",
  },
]

const eligibleServices = [
  "Ümumi terapiya müayinəsi",
  "Laborator analizləri",
  "EKQ və Exo-KQ",
  "Rentgen müayinəsi",
  "Pediatrik xidmətlər",
  "Sağlamlıq arayışları",
  "Vaksinasiya xidmətləri",
  "Fizioterapiya",
]

const requiredDocuments = [
  {
    category: "Qazi statusu",
    documents: ["Qazi vəsiqəsi", "Şəxsiyyət vəsiqəsi"],
  },
  {
    category: "Əlillik statusu",
    documents: ["Əlillik vəsiqəsi", "Şəxsiyyət vəsiqəsi", "Tibbi arayış"],
  },
  {
    category: "Sosial yardım",
    documents: ["Sosial yardım vəsiqəsi", "Şəxsiyyət vəsiqəsi", "Gəlir arayışı"],
  },
]

export default function SocialAidPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">Sosial Yardım</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Qazi, əlil və sosial yardım alan vətəndaşlar üçün xüsusi endirimlər və güzəştlər
        </p>
      </div>

      {/* Benefits Overview */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Endirim imkanları</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-2 border-blue-100">
                <CardHeader>
                  <IconComponent className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-blue-800">{benefit.title}</CardTitle>
                  <CardDescription className="text-lg">{benefit.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge className="bg-blue-100 text-blue-800 text-sm px-3 py-1">{benefit.category}</Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Eligible Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Endirim tətbiq olunan xidmətlər</h2>
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              Daxil olan xidmətlər
            </CardTitle>
            <CardDescription>Aşağıdakı xidmətlərdə sosial endirimlərdən yararlanmaq mümkündür</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {eligibleServices.map((service, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm">{service}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Required Documents */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Tələb olunan sənədlər</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {requiredDocuments.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg text-center">{item.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {item.documents.map((doc, docIndex) => (
                    <li key={docIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                      {doc}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* How to Apply */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Necə müraciət etmək olar</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Sənədləri hazırlayın</h3>
              <p className="text-sm text-gray-600">Statusunuza uyğun sənədləri toplayın</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Qeydiyyatdan keçin</h3>
              <p className="text-sm text-gray-600">Profil yaradarkən statusunuzu qeyd edin</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Sənədləri təqdim edin</h3>
              <p className="text-sm text-gray-600">İlk qəbulda sənədlərinizi gətirin</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Endirimlərdən yararlanın</h3>
              <p className="text-sm text-gray-600">Avtomatik endirim tətbiq olunur</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact and CTA */}
      <div className="bg-blue-50 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Suallarınız var?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Sosial yardım proqramımız haqqında ətraflı məlumat almaq və ya müraciət prosesi ilə bağlı kömək almaq üçün
            bizimlə əlaqə saxlayın.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center bg-white">
            <CardContent className="p-6">
              <Phone className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Telefon əlaqə</h3>
              <p className="text-blue-600 font-medium">+994 12 555-55-55</p>
              <p className="text-sm text-gray-600">Bazar ertəsi - Şənbə: 08:00-20:00</p>
            </CardContent>
          </Card>

          <Card className="text-center bg-white">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Sosial işçi</h3>
              <p className="text-blue-600 font-medium">Günay Məmmədova</p>
              <p className="text-sm text-gray-600">Sosial yardım koordinatoru</p>
            </CardContent>
          </Card>

          <Card className="text-center bg-white">
            <CardContent className="p-6">
              <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Məsləhət saatları</h3>
              <p className="text-blue-600 font-medium">Çərşənbə axşamı</p>
              <p className="text-sm text-gray-600">14:00-17:00 (pulsuz məsləhət)</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/qeydiyyat">Qeydiyyatdan keç</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/elaqe">Əlaqə saxla</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
