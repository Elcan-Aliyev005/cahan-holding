"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { User, Calendar, CreditCard, Edit, Save, X, Clock, Shield, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Appointment {
  id: string
  doctorName: string
  specialty: string
  service: string
  date: string
  time: string
  status: "PENDING" | "CONFIRMED" | "CANCELLED"
  price: number
}

interface Payment {
  id: string
  date: string
  amount: number
  method: string
  status: string
  description: string
}

export default function ProfilePage() {
  const { data: session, update } = useSession()
  const [isEditing, setIsEditing] = useState(false)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    firstName: session?.user?.name?.split(" ")[0] || "",
    lastName: session?.user?.name?.split(" ")[1] || "",
    email: session?.user?.email || "",
    phone: "",
    birthDate: "",
    isQazi: session?.user?.isQazi || false,
    hasDisability: session?.user?.hasDisability || false,
    hasSocialAid: session?.user?.hasSocialAid || false,
  })

  useEffect(() => {
    if (session) {
      fetchUserData()
    }
  }, [session])

  const fetchUserData = async () => {
    try {
      // Mock data - in real app, these would be API calls
      const mockAppointments: Appointment[] = [
        {
          id: "1",
          doctorName: "Dr. Leyla Həsənova",
          specialty: "Terapevt",
          service: "Ümumi müayinə",
          date: "2024-01-20",
          time: "14:00 - 15:00",
          status: "CONFIRMED",
          price: 25,
        },
        {
          id: "2",
          doctorName: "Dr. Səbinə Əliyeva",
          specialty: "Kardioloq",
          service: "EKQ müayinəsi",
          date: "2024-01-25",
          time: "10:00 - 11:00",
          status: "PENDING",
          price: 40,
        },
      ]

      const mockPayments: Payment[] = [
        {
          id: "1",
          date: "2024-01-15",
          amount: 25,
          method: "Kart",
          status: "succeeded",
          description: "Dr. Leyla Həsənova - Ümumi müayinə",
        },
        {
          id: "2",
          date: "2024-01-10",
          amount: 20,
          method: "Nəğd",
          status: "succeeded",
          description: "Laborator analizi",
        },
      ]

      setAppointments(mockAppointments)
      setPayments(mockPayments)
    } catch (error) {
      console.error("Error fetching user data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    try {
      // TODO: Implement profile update API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update session
      await update({
        ...session,
        user: {
          ...session?.user,
          name: `${formData.firstName} ${formData.lastName}`,
          isQazi: formData.isQazi,
          hasDisability: formData.hasDisability,
          hasSocialAid: formData.hasSocialAid,
        },
      })

      setIsEditing(false)
      toast({
        title: "Profil yeniləndi",
        description: "Məlumatlarınız uğurla yeniləndi.",
      })
    } catch (error) {
      toast({
        title: "Xəta baş verdi",
        description: "Profil yeniləməsində xəta baş verdi.",
        variant: "destructive",
      })
    }
  }

  const cancelAppointment = async (appointmentId: string) => {
    try {
      // TODO: Implement appointment cancellation API call
      setAppointments((prev) =>
        prev.map((apt) => (apt.id === appointmentId ? { ...apt, status: "CANCELLED" as const } : apt)),
      )

      toast({
        title: "Qəbul ləğv edildi",
        description: "Qəbulunuz uğurla ləğv edildi.",
      })
    } catch (error) {
      toast({
        title: "Xəta baş verdi",
        description: "Qəbul ləğv edilməsində xəta baş verdi.",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <Badge className="bg-green-100 text-green-800">Təsdiqlənib</Badge>
      case "PENDING":
        return <Badge className="bg-yellow-100 text-yellow-800">Gözləyir</Badge>
      case "CANCELLED":
        return <Badge className="bg-red-100 text-red-800">Ləğv edilib</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">Yüklənir...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Profil</h1>
            <p className="text-gray-600">Hesab məlumatlarınızı idarə edin</p>
          </div>
          <div className="flex items-center gap-2">
            {session?.user?.isQazi && <Badge className="bg-blue-100 text-blue-800">Qazi</Badge>}
            {session?.user?.hasDisability && <Badge className="bg-purple-100 text-purple-800">Əlil</Badge>}
            {session?.user?.hasSocialAid && <Badge className="bg-green-100 text-green-800">Sosial yardım</Badge>}
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profil
            </TabsTrigger>
            <TabsTrigger value="appointments" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Qəbullar
            </TabsTrigger>
            <TabsTrigger value="payments" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Ödənişlər
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Şəxsi məlumatlar</CardTitle>
                    <CardDescription>Hesab məlumatlarınızı yeniləyin</CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Redaktə et
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        <X className="mr-2 h-4 w-4" />
                        Ləğv et
                      </Button>
                      <Button onClick={handleSaveProfile}>
                        <Save className="mr-2 h-4 w-4" />
                        Yadda saxla
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Ad</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Soyad</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fin">FIN</Label>
                  <Input id="fin" value={session?.user?.fin || ""} disabled className="bg-gray-50" />
                  <p className="text-xs text-gray-500">FIN nömrəsi dəyişdirilə bilməz</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-poçt</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing}
                      placeholder="+994501234567"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate">Doğum tarixi</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData((prev) => ({ ...prev, birthDate: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <Label className="text-base font-medium">Sosial status</Label>
                  </div>

                  <div className="space-y-3 pl-7">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="isQazi"
                        checked={formData.isQazi}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isQazi: !!checked }))}
                        disabled={!isEditing}
                      />
                      <Label htmlFor="isQazi">Qazi</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="hasDisability"
                        checked={formData.hasDisability}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, hasDisability: !!checked }))}
                        disabled={!isEditing}
                      />
                      <Label htmlFor="hasDisability">Əlillik var</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="hasSocialAid"
                        checked={formData.hasSocialAid}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, hasSocialAid: !!checked }))}
                        disabled={!isEditing}
                      />
                      <Label htmlFor="hasSocialAid">Sosial yardım alıram</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments">
            <Card>
              <CardHeader>
                <CardTitle>Qəbul tarixçəsi</CardTitle>
                <CardDescription>Keçmiş və gələcək qəbullarınız</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <Card key={appointment.id} className="border-l-4 border-l-green-500">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{appointment.doctorName}</h3>
                              <Badge variant="outline">{appointment.specialty}</Badge>
                              {getStatusBadge(appointment.status)}
                            </div>
                            <p className="text-sm text-gray-600">{appointment.service}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {new Date(appointment.date).toLocaleDateString("az-AZ")}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {appointment.time}
                              </div>
                              <div className="font-medium text-green-600">{appointment.price} AZN</div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {appointment.status === "CONFIRMED" && (
                              <Button variant="outline" size="sm" onClick={() => cancelAppointment(appointment.id)}>
                                Ləğv et
                              </Button>
                            )}
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {appointments.length === 0 && (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">Hələ qəbulunuz yoxdur</p>
                      <Button className="mt-4 bg-green-600 hover:bg-green-700" asChild>
                        <a href="/qebul">İlk qəbulu alın</a>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Ödəniş tarixçəsi</CardTitle>
                <CardDescription>Keçmiş ödənişləriniz və qəbzlər</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payments.map((payment) => (
                    <Card key={payment.id} className="border-l-4 border-l-blue-500">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{payment.description}</h3>
                              <Badge className="bg-green-100 text-green-800">
                                {payment.status === "succeeded" ? "Uğurlu" : payment.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {new Date(payment.date).toLocaleDateString("az-AZ")}
                              </div>
                              <div className="flex items-center gap-1">
                                <CreditCard className="h-4 w-4" />
                                {payment.method}
                              </div>
                              <div className="font-medium text-green-600">{payment.amount} AZN</div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Qəbz
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {payments.length === 0 && (
                    <div className="text-center py-8">
                      <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">Hələ ödənişiniz yoxdur</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
