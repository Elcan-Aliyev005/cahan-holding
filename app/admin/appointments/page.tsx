import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Search, Filter, Eye, Edit, Trash2 } from "lucide-react"

export default function AppointmentsPage() {
  // Mock appointments data
  const appointments = [
    {
      id: "1",
      patientName: "Leyla Məmmədova",
      patientFin: "1234567890",
      doctorName: "Dr. Rəşad Quliyev",
      service: "Pediatriya",
      date: "2024-01-25",
      time: "09:00",
      status: "CONFIRMED",
      amount: 20,
      paymentStatus: "COMPLETED",
    },
    {
      id: "2",
      patientName: "Əli Həsənov",
      patientFin: "5555555555",
      doctorName: "Dr. Səbinə Əliyeva",
      service: "Kardiologiya",
      date: "2024-01-25",
      time: "10:30",
      status: "PENDING",
      amount: 30,
      paymentStatus: "PENDING",
    },
    {
      id: "3",
      patientName: "Fatimə Quliyeva",
      patientFin: "9999999999",
      doctorName: "Dr. Leyla Həsənova",
      service: "Terapiya",
      date: "2024-01-25",
      time: "14:00",
      status: "CANCELLED",
      amount: 25,
      paymentStatus: "REFUNDED",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-100 text-green-800"
      case "PENDING":
        return "bg-yellow-100 text-yellow-800"
      case "CANCELLED":
        return "bg-red-100 text-red-800"
      case "COMPLETED":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "Təsdiqlənib"
      case "PENDING":
        return "Gözləyir"
      case "CANCELLED":
        return "Ləğv edilib"
      case "COMPLETED":
        return "Tamamlanıb"
      default:
        return status
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800"
      case "PENDING":
        return "bg-yellow-100 text-yellow-800"
      case "FAILED":
        return "bg-red-100 text-red-800"
      case "REFUNDED":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPaymentStatusText = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "Ödənilib"
      case "PENDING":
        return "Gözləyir"
      case "FAILED":
        return "Uğursuz"
      case "REFUNDED":
        return "Geri qaytarılıb"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Qəbul İdarəetməsi</h1>
          <p className="text-gray-600">Bütün qəbulları idarə edin</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Calendar className="mr-2 h-4 w-4" />
          Yeni Qəbul
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Xəstə adı, həkim və ya FİN ilə axtarın..." className="w-full" />
            </div>
            <Button variant="outline">
              <Search className="mr-2 h-4 w-4" />
              Axtar
            </Button>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filtr
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Qəbullar ({appointments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Xəstə</th>
                  <th className="text-left py-3 px-4 font-medium">Həkim</th>
                  <th className="text-left py-3 px-4 font-medium">Xidmət</th>
                  <th className="text-left py-3 px-4 font-medium">Tarix/Saat</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Məbləğ</th>
                  <th className="text-left py-3 px-4 font-medium">Ödəniş</th>
                  <th className="text-left py-3 px-4 font-medium">Əməliyyatlar</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{appointment.patientName}</div>
                        <div className="text-sm text-gray-500 font-mono">{appointment.patientFin}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{appointment.doctorName}</div>
                    </td>
                    <td className="py-3 px-4">{appointment.service}</td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{new Date(appointment.date).toLocaleDateString("az-AZ")}</div>
                        <div className="text-sm text-gray-500">{appointment.time}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(appointment.status)}>{getStatusText(appointment.status)}</Badge>
                    </td>
                    <td className="py-3 px-4 font-medium">{appointment.amount} AZN</td>
                    <td className="py-3 px-4">
                      <Badge className={getPaymentStatusColor(appointment.paymentStatus)}>
                        {getPaymentStatusText(appointment.paymentStatus)}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
