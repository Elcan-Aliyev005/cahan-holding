import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Award, Globe, Calendar, Clock } from "lucide-react"

const doctors = [
  {
    id: 1,
    name: "Dr. Leyla Həsənova",
    specialty: "Terapevt",
    bio: "15 illik təcrübəsi olan ümumi terapevt həkim. Daxili xəstəliklər və preventiv tibb sahəsində mütəxəssis.",
    photo: "/female-doctor-portrait.png",
    certificates: ["Terapiya sertifikatı", "Daxili xəstəliklər", "Preventiv tibb"],
    foreignWork: ["Johns Hopkins Hospital (ABŞ)", "Mayo Clinic (ABŞ)"],
    isOnDuty: true,
    rating: 4.9,
    experience: "15 il",
    languages: ["Azərbaycan", "İngilis", "Rus"],
    nextAvailable: "Bu gün 14:00",
    price: "25 AZN",
  },
  {
    id: 2,
    name: "Dr. Rəşad Quliyev",
    specialty: "Pediatr",
    bio: "Uşaq xəstəlikləri üzrə mütəxəssis həkim. Yenidoğulmuş uşaqlardan yeniyetmələrə qədər bütün yaş qrupları.",
    photo: "/male-pediatrician-portrait.jpg",
    certificates: ["Pediatriya sertifikatı", "Uşaq immunologiyası", "Neonatal reanimasiya"],
    foreignWork: ["Boston Children's Hospital (ABŞ)", "Great Ormond Street Hospital (Böyük Britaniya)"],
    isOnDuty: false,
    rating: 4.8,
    experience: "12 il",
    languages: ["Azərbaycan", "İngilis"],
    nextAvailable: "Sabah 09:00",
    price: "20 AZN",
  },
  {
    id: 3,
    name: "Dr. Səbinə Əliyeva",
    specialty: "Kardioloq",
    bio: "Ürək xəstəlikləri üzrə ekspert həkim. İnvaziv və qeyri-invaziv kardiologiya sahəsində ixtisaslaşıb.",
    photo: "/female-cardiologist-portrait.jpg",
    certificates: ["Kardiologiya sertifikatı", "İnvaziv kardiologiya", "Elektrofiziologiya"],
    foreignWork: ["Mayo Clinic (ABŞ)", "Charité Berlin (Almaniya)", "Cleveland Clinic (ABŞ)"],
    isOnDuty: false,
    rating: 5.0,
    experience: "18 il",
    languages: ["Azərbaycan", "İngilis", "Alman"],
    nextAvailable: "Çərşənbə axşamı 16:00",
    price: "40 AZN",
  },
]

export default function DoctorsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Həkim heyətimiz</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Təcrübəli və peşəkar həkimlərimiz sizin sağlamlığınız üçün buradalar
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <Input placeholder="Həkim adı və ya ixtisas axtarın..." className="flex-1" />
          <Select>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="İxtisas seçin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Bütün ixtisaslar</SelectItem>
              <SelectItem value="terapevt">Terapevt</SelectItem>
              <SelectItem value="pediatr">Pediatr</SelectItem>
              <SelectItem value="kardioloq">Kardioloq</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Hamısı
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Növbətçi
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Bu gün mövcud
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Xarici təcrübə
          </Badge>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
        {doctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <img
                  src={doctor.photo || "/placeholder.svg"}
                  alt={doctor.name}
                  className="w-full h-full rounded-full object-cover border-4 border-green-100"
                />
                {doctor.isOnDuty && (
                  <div className="absolute -top-1 -right-1">
                    <Badge className="bg-green-500 text-white text-xs px-2 py-1">Növbətçi</Badge>
                  </div>
                )}
              </div>

              <CardTitle className="text-xl">{doctor.name}</CardTitle>
              <CardDescription className="text-green-600 font-medium">{doctor.specialty}</CardDescription>

              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm text-gray-600">({doctor.rating})</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 text-center">{doctor.bio}</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Təcrübə:</span>
                  <span>{doctor.experience}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Dillər:</span>
                  <span>{doctor.languages.join(", ")}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Növbəti qəbul:</span>
                  <span className="text-green-600">{doctor.nextAvailable}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-2">Sertifikatlar:</h4>
                <div className="flex flex-wrap gap-1">
                  {doctor.certificates.slice(0, 2).map((cert, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                  {doctor.certificates.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{doctor.certificates.length - 2} daha
                    </Badge>
                  )}
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-2">Xarici təcrübə:</h4>
                <div className="space-y-1">
                  {doctor.foreignWork.slice(0, 1).map((work, index) => (
                    <div key={index} className="flex items-center gap-1 text-xs text-gray-600">
                      <MapPin className="h-3 w-3" />
                      {work}
                    </div>
                  ))}
                  {doctor.foreignWork.length > 1 && (
                    <p className="text-xs text-gray-500">+{doctor.foreignWork.length - 1} daha</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-lg font-semibold text-green-600">{doctor.price}</div>
                <Button className="bg-green-600 hover:bg-green-700" asChild>
                  <Link href={`/qebul?doctor=${doctor.id}`}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Qəbul al
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-green-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Həkimimizi tapa bilmirsiniz?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Bizim geniş həkim heyətimiz müxtəlif ixtisaslar üzrə xidmət göstərir. Əgər axtardığınız ixtisası tapa
          bilmirsinizsə, bizimlə əlaqə saxlayın.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline">
            <Link href="/elaqe">Əlaqə saxla</Link>
          </Button>
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <Link href="/xidmetler">Xidmətlərə bax</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
