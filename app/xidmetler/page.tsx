import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Heart, Users, Activity, Eye, Brain, Stethoscope, Calendar, Clock } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Ümumi Terapiya",
    description: "Ümumi sağlamlıq müayinəsi və müalicə xidmətləri. Yetişkinlər üçün kompleks tibbi yardım.",
    icon: Heart,
    analyses: ["Qan analizi", "Sidik analizi", "EKQ", "Rentgen"],
    price: "25 AZN",
    duration: "30 dəq",
    available: true,
  },
  {
    id: 2,
    title: "Pediatriya",
    description: "Uşaq xəstəlikləri və müalicəsi üzrə xidmətlər. 0-18 yaş arası uşaqlar üçün.",
    icon: Users,
    analyses: ["Uşaq müayinəsi", "Vaksinasiya", "Böyümə analizi", "Allerji testləri"],
    price: "20 AZN",
    duration: "25 dəq",
    available: true,
  },
  {
    id: 3,
    title: "Kardiologiya",
    description: "Ürək xəstəlikləri diaqnostikası və müalicəsi. Kardiovaskulyar sistem müayinəsi.",
    icon: Activity,
    analyses: ["EKQ", "Exo-KQ", "Stress test", "Holter monitoru"],
    price: "40 AZN",
    duration: "45 dəq",
    available: true,
  },
  {
    id: 4,
    title: "Oftalmologiya",
    description: "Göz xəstəlikləri və görmə problemlərinin müalicəsi.",
    icon: Eye,
    analyses: ["Görmə kəskinliyi", "Göz dibi müayinəsi", "Tonometriya"],
    price: "30 AZN",
    duration: "20 dəq",
    available: false,
  },
  {
    id: 5,
    title: "Nevrologiya",
    description: "Sinir sistemi xəstəlikləri və beyin fəaliyyəti ilə bağlı problemlər.",
    icon: Brain,
    analyses: ["EEQ", "MRT", "Nevroloji müayinə"],
    price: "35 AZN",
    duration: "40 dəq",
    available: true,
  },
  {
    id: 6,
    title: "Daxili xəstəliklər",
    description: "Daxili orqanların xəstəlikləri və kompleks diaqnostika.",
    icon: Stethoscope,
    analyses: ["USM", "Laborator testlər", "Endoskopiya"],
    price: "30 AZN",
    duration: "35 dəq",
    available: true,
  },
]

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Xidmətlərimiz</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Müasir avadanlıqlar və peşəkar həkim heyəti ilə sizə ən yaxşı tibbi xidməti təqdim edirik
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <Input placeholder="Xidmət axtarın..." className="max-w-sm" />
        <div className="flex gap-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Hamısı
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Mövcud
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Yeni
          </Badge>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((service) => {
          const IconComponent = service.icon
          return (
            <Card key={service.id} className="hover:shadow-lg transition-shadow relative">
              {!service.available && (
                <div className="absolute inset-0 bg-gray-100/80 rounded-lg flex items-center justify-center z-10">
                  <Badge variant="secondary">Tezliklə</Badge>
                </div>
              )}

              <CardHeader>
                <div className="flex items-start justify-between">
                  <IconComponent className="h-12 w-12 text-green-600 mb-4" />
                  {service.available && <Badge className="bg-green-100 text-green-800">Mövcud</Badge>}
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-sm">{service.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Analiz növləri:</h4>
                  <div className="flex flex-wrap gap-1">
                    {service.analyses.map((analysis, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {analysis}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {service.duration}
                  </div>
                  <div className="font-semibold text-green-600">{service.price}</div>
                </div>

                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={!service.available}
                  asChild={service.available}
                >
                  {service.available ? (
                    <Link href={`/qebul?service=${service.id}`}>
                      <Calendar className="mr-2 h-4 w-4" />
                      Qəbul al
                    </Link>
                  ) : (
                    <>Tezliklə mövcud olacaq</>
                  )}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* CTA Section */}
      <div className="bg-green-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Xidmətimiz haqqında sualınız var?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Həkimlərimiz və tibbi personalımız sizə kömək etməyə hazırdır. Bizimlə əlaqə saxlayın və ya birbaşa qəbul
          alın.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline">
            <Link href="/elaqe">Əlaqə saxla</Link>
          </Button>
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <Link href="/hekimler">Həkimləri gör</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
