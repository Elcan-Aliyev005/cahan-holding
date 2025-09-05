import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Clock, Users, Star, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-green-50 to-green-100">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/modern-hospital-interior.png')",
          }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Sağlamlığınız bizim üçün önəmlidir
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 text-pretty">
            AzMedical — onlayn qəbul, sürətli ödəniş, peşəkar həkim heyəti
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link href="/xidmetler">Qəbul al</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/xidmetler">Xidmətlər</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Benefits Banner - Conditional */}
      <section className="bg-blue-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-medium">
              Qazi, əlil və sosial yardım alan vətəndaşlar üçün xüsusi endirimlər mövcuddur
            </span>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Xidmətlərimiz</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Müasir avadanlıqlar və peşəkar həkim heyəti ilə sizə ən yaxşı tibbi xidməti təqdim edirik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Ümumi Terapiya</CardTitle>
                <CardDescription>Ümumi sağlamlıq müayinəsi və müalicə xidmətləri</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">Qan analizi</Badge>
                  <Badge variant="secondary">Sidik analizi</Badge>
                  <Badge variant="secondary">EKQ</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Pediatriya</CardTitle>
                <CardDescription>Uşaq xəstəlikləri və müalicəsi üzrə xidmətlər</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">Uşaq müayinəsi</Badge>
                  <Badge variant="secondary">Vaksinasiya</Badge>
                  <Badge variant="secondary">Böyümə analizi</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Kardiologiya</CardTitle>
                <CardDescription>Ürək xəstəlikləri diaqnostikası və müalicəsi</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="secondary">EKQ</Badge>
                  <Badge variant="secondary">Exo-KQ</Badge>
                  <Badge variant="secondary">Stress test</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/xidmetler">Bütün xidmətlər</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Həkim heyətimiz</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Təcrübəli və peşəkar həkimlərimiz sizin sağlamlığınız üçün buradalar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/female-doctor-portrait.png"
                    alt="Dr. Leyla Həsənova"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle>Dr. Leyla Həsənova</CardTitle>
                <CardDescription>Terapevt</CardDescription>
                <Badge className="bg-green-100 text-green-800">Növbətçi</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">15 illik təcrübəsi olan ümumi terapevt həkim</p>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/male-pediatrician-portrait.jpg"
                    alt="Dr. Rəşad Quliyev"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle>Dr. Rəşad Quliyev</CardTitle>
                <CardDescription>Pediatr</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Uşaq xəstəlikləri üzrə mütəxəssis həkim</p>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src="/female-cardiologist-portrait.jpg"
                    alt="Dr. Səbinə Əliyeva"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle>Dr. Səbinə Əliyeva</CardTitle>
                <CardDescription>Kardioloq</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Ürək xəstəlikləri üzrə ekspert həkim</p>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/hekimler">Bütün həkimlər</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sürətli Xidmət</h3>
              <p className="text-gray-600">Onlayn qeydiyyat və sürətli qəbul prosesi</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Təhlükəsiz Ödəniş</h3>
              <p className="text-gray-600">Güvənli onlayn ödəniş sistemi</p>
            </div>
            <div className="text-center">
              <Calendar className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Çevik Qrafik</h3>
              <p className="text-gray-600">Sizə uyğun vaxt seçimi imkanı</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
