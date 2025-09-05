import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, Users, Award, Target, CheckCircle } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Pasiyent mərkəzli yanaşma",
    description: "Hər pasiyentimizin fərdi ehtiyaclarını nəzərə alaraq ən yaxşı tibbi xidməti təqdim edirik.",
  },
  {
    icon: Shield,
    title: "Keyfiyyət və təhlükəsizlik",
    description: "Beynəlxalq standartlara uyğun keyfiyyətli və təhlükəsiz tibbi xidmət göstəririk.",
  },
  {
    icon: Users,
    title: "Komanda işi",
    description: "Peşəkar həkim heyətimiz və tibbi personalımız vahid komanda kimi çalışır.",
  },
  {
    icon: Award,
    title: "Davamlı inkişaf",
    description: "Həkimlərimiz davamlı olaraq öz biliklərini artırır və yeni texnologiyaları öyrənirlər.",
  },
]

const achievements = [
  { number: "15+", label: "İllik təcrübə" },
  { number: "50+", label: "Peşəkar həkim" },
  { number: "10,000+", label: "Məmnun pasiyent" },
  { number: "24/7", label: "Təcili yardım" },
]

const standards = [
  "ISO 9001:2015 Keyfiyyət İdarəetmə Sistemi",
  "JCI (Joint Commission International) Akkreditasiyası",
  "Azərbaycan Respublikası Səhiyyə Nazirliyi Lisenziyası",
  "Avropa Tibbi Standartları (EN 15224)",
  "HIPAA Məlumat Təhlükəsizliyi Standartları",
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">AzMedical haqqında</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
          2008-ci ildən bəri Azərbaycanda keyfiyyətli tibbi xidmət göstərən AzMedical, müasir avadanlıqlar və peşəkar
          həkim heyəti ilə pasiyentlərimizin sağlamlığını qoruyur.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-2xl text-green-800 flex items-center gap-2">
              <Target className="h-6 w-6" />
              Missiyamız
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-700 leading-relaxed">
              Azərbaycanda yaşayan hər bir insana keyfiyyətli, əlçatan və müasir tibbi xidmət təqdim etmək.
              Pasiyentlərimizin sağlamlığını qorumaq və həyat keyfiyyətini artırmaq əsas məqsədimizdir.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-2xl text-blue-800 flex items-center gap-2">
              <Award className="h-6 w-6" />
              Vizyonumuz
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-blue-700 leading-relaxed">
              Regionda aparıcı tibbi müəssisə olmaq və beynəlxalq standartlara uyğun innovativ tibbi xidmətlərlə
              tanınmaq. Gələcək nəsillərin sağlamlığına töhfə vermək.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Dəyərlərimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <IconComponent className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-green-600 text-white rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Nailiyyətlərimiz</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold mb-2">{achievement.number}</div>
              <div className="text-green-100">{achievement.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Standards */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Keyfiyyət Standartlarımız</h2>
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-center">Beynəlxalq Sertifikatlar və Akkreditasiyalar</CardTitle>
              <CardDescription className="text-center">
                Xidmət keyfiyyətimizi təmin etmək üçün beynəlxalq standartlara riayət edirik
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {standards.map((standard, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{standard}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Komandamız</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                <img src="/placeholder.svg?key=team1" alt="Baş həkim" className="w-full h-full object-cover" />
              </div>
              <CardTitle>Prof. Dr. Əli Məmmədov</CardTitle>
              <CardDescription>Baş həkim və təsisçi</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                25 illik təcrübəsi olan kardioloq həkim. Harvard Tibb Məktəbində təhsil alıb.
              </p>
              <div className="flex justify-center gap-1 mt-2">
                <Badge variant="secondary">Kardiologiya</Badge>
                <Badge variant="secondary">İdarəetmə</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                <img src="/placeholder.svg?key=team2" alt="Baş tibb bacısı" className="w-full h-full object-cover" />
              </div>
              <CardTitle>Günel Həsənova</CardTitle>
              <CardDescription>Baş tibb bacısı</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Tibbi personalın koordinasiyası və pasiyent xidmətlərinin keyfiyyətindən məsul.
              </p>
              <div className="flex justify-center gap-1 mt-2">
                <Badge variant="secondary">Tibb bacısı</Badge>
                <Badge variant="secondary">Koordinasiya</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
                <img src="/placeholder.svg?key=team3" alt="Texniki direktor" className="w-full h-full object-cover" />
              </div>
              <CardTitle>İng. Rəşad Quliyev</CardTitle>
              <CardDescription>Texniki direktor</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Tibbi avadanlıqların texniki dəstəyi və innovativ həllərin tətbiqi.
              </p>
              <div className="flex justify-center gap-1 mt-2">
                <Badge variant="secondary">Texnologiya</Badge>
                <Badge variant="secondary">İnnovasiya</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gray-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bizimlə əlaqə saxlayın</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          AzMedical haqqında daha ətraflı məlumat almaq və ya suallarınızı vermək üçün bizimlə əlaqə saxlaya bilərsiniz.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Card className="p-4 bg-white">
            <div className="text-sm text-gray-600">Telefon</div>
            <div className="font-semibold">+994 12 555-55-55</div>
          </Card>
          <Card className="p-4 bg-white">
            <div className="text-sm text-gray-600">E-poçt</div>
            <div className="font-semibold">info@azmedical.az</div>
          </Card>
          <Card className="p-4 bg-white">
            <div className="text-sm text-gray-600">Ünvan</div>
            <div className="font-semibold">Azadlıq prospekti 123</div>
          </Card>
        </div>
      </div>
    </div>
  )
}
