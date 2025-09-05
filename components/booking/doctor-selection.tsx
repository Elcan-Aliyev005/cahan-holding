"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Clock, Award, Calendar } from "lucide-react"

interface Doctor {
  id: string
  fullName: string
  specialty: string
  bio: string
  photoUrl: string | null
  isOnDuty: boolean
  certificates: string[]
  foreignWork: string[]
}

interface Service {
  id: string
  title: string
  description: string
}

interface DoctorSelectionProps {
  selectedServiceId: string
  selectedDoctorId: string
  onSelect: (doctorId: string, serviceId: string) => void
}

export function DoctorSelection({ selectedServiceId, selectedDoctorId, onSelect }: DoctorSelectionProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all") // Updated default value

  useEffect(() => {
    fetchDoctorsAndServices()
  }, [])

  const fetchDoctorsAndServices = async () => {
    try {
      // Mock data - in real app, this would be API calls
      const mockDoctors: Doctor[] = [
        {
          id: "1",
          fullName: "Dr. Leyla Həsənova",
          specialty: "Terapevt",
          bio: "15 illik təcrübəsi olan ümumi terapevt həkim",
          photoUrl: "/female-doctor-portrait.png",
          isOnDuty: true,
          certificates: ["Terapiya sertifikatı", "Daxili xəstəliklər"],
          foreignWork: ["Johns Hopkins Hospital (ABŞ)"],
        },
        {
          id: "2",
          fullName: "Dr. Rəşad Quliyev",
          specialty: "Pediatr",
          bio: "Uşaq xəstəlikləri üzrə mütəxəssis həkim",
          photoUrl: "/male-pediatrician-portrait.jpg",
          isOnDuty: false,
          certificates: ["Pediatriya sertifikatı", "Uşaq immunologiyası"],
          foreignWork: ["Boston Children's Hospital (ABŞ)"],
        },
        {
          id: "3",
          fullName: "Dr. Səbinə Əliyeva",
          specialty: "Kardioloq",
          bio: "Ürək xəstəlikləri üzrə ekspert həkim",
          photoUrl: "/female-cardiologist-portrait.jpg",
          isOnDuty: false,
          certificates: ["Kardiologiya sertifikatı", "İnvaziv kardiologiya"],
          foreignWork: ["Mayo Clinic (ABŞ)", "Charité Berlin (Almaniya)"],
        },
      ]

      const mockServices: Service[] = [
        { id: "1", title: "Ümumi Terapiya", description: "Ümumi sağlamlıq müayinəsi" },
        { id: "2", title: "Pediatriya", description: "Uşaq xəstəlikləri" },
        { id: "3", title: "Kardiologiya", description: "Ürək xəstəlikləri" },
      ]

      setDoctors(mockDoctors)
      setServices(mockServices)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === "all" || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  const specialties = [...new Set(doctors.map((d) => d.specialty))]

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-pulse">Həkimlər yüklənir...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Həkim seçin</h2>
        <p className="text-gray-600">Qəbul almaq istədiyiniz həkimi seçin</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Həkim adı və ya ixtisas axtarın..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="İxtisas seçin" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Bütün ixtisaslar</SelectItem>
            {specialties.map((specialty) => (
              <SelectItem key={specialty} value={specialty}>
                {specialty}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Service Selection */}
      {!selectedServiceId && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg">Xidmət seçin</CardTitle>
            <CardDescription>Əvvəlcə hansı xidməti almaq istədiyinizi seçin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {services.map((service) => (
                <Button
                  key={service.id}
                  variant="outline"
                  className="h-auto p-4 text-left justify-start bg-transparent"
                  onClick={() => onSelect("", service.id)}
                >
                  <div>
                    <div className="font-medium">{service.title}</div>
                    <div className="text-sm text-gray-500">{service.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card
            key={doctor.id}
            className={`hover:shadow-lg transition-shadow cursor-pointer ${
              selectedDoctorId === doctor.id ? "ring-2 ring-green-500 bg-green-50" : ""
            }`}
            onClick={() => onSelect(doctor.id, selectedServiceId)}
          >
            <CardHeader className="text-center">
              <div className="relative w-20 h-20 mx-auto mb-3">
                <img
                  src={doctor.photoUrl || "/placeholder.svg"}
                  alt={doctor.fullName}
                  className="w-full h-full rounded-full object-cover border-4 border-green-100"
                />
                {doctor.isOnDuty && (
                  <div className="absolute -top-1 -right-1">
                    <Badge className="bg-green-500 text-white text-xs">Növbətçi</Badge>
                  </div>
                )}
              </div>
              <CardTitle className="text-lg">{doctor.fullName}</CardTitle>
              <CardDescription className="text-green-600 font-medium">{doctor.specialty}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600 text-center">{doctor.bio}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Sertifikatlar:</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {doctor.certificates.slice(0, 2).map((cert, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                  {doctor.certificates.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{doctor.certificates.length - 2}
                    </Badge>
                  )}
                </div>
              </div>

              {doctor.foreignWork.length > 0 && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Xarici təcrübə:</span>
                  </div>
                  <p className="text-xs text-gray-600">{doctor.foreignWork[0]}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <Clock className="h-4 w-4" />
                  <span>Mövcud</span>
                </div>
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelect(doctor.id, selectedServiceId)
                  }}
                >
                  <Calendar className="mr-1 h-4 w-4" />
                  Seç
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">Axtarış şərtlərinə uyğun həkim tapılmadı</p>
        </div>
      )}
    </div>
  )
}
