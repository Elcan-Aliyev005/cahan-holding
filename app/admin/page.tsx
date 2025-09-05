import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, TrendingUp, Clock, CheckCircle, XCircle, DollarSign } from "lucide-react"

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)

  // Mock statistics - in real app, fetch from database
  const stats = {
    totalUsers: 1247,
    totalAppointments: 89,
    todayAppointments: 12,
    totalRevenue: 15420,
    pendingAppointments: 5,
    confirmedAppointments: 7,
    cancelledAppointments: 2,
    monthlyGrowth: 12.5,
  }

  const recentAppointments = [
    {
      id: "1",
      patientName: "Leyla Məmmədova",
      doctorName: "Dr. Rəşad Quliyev",
      service: "Pediatriya",
      time: "09:00",
      status: "CONFIRMED",
    },
    {
      id: "2",
      patientName: "Əli Həsənov",
      doctorName: "Dr. Səbinə Əliyeva",
      service: "Kardiologiya",
      time: "10:30",
      status: "PENDING",
    },
    {
      id: "3",
      patientName: "Fatimə Quliyeva",
      doctorName: "Dr. Leyla Həsənova",
      service: "Terapiya",
      time: "14:00",
      status: "CONFIRMED",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "text-green-600 bg-green-100"
      case "PENDING":
        return "text-yellow-600 bg-yellow-100"
      case "CANCELLED":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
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
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Xoş gəlmisiniz, {session?.user?.name}</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ümumi İstifadəçilər</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">+{stats.monthlyGrowth}% bu ay</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bu Gün Qəbullar</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayAppointments}</div>
            <p className="text-xs text-muted-foreground">{stats.totalAppointments} ümumi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aylıq Gəlir</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRevenue} AZN</div>
            <p className="text-xs text-muted-foreground">+{stats.monthlyGrowth}% artım</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qəbul Statusu</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-3 w-3 text-green-600" />
                <span>{stats.confirmedAppointments} Təsdiqlənib</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-3 w-3 text-yellow-600" />
                <span>{stats.pendingAppointments} Gözləyir</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <XCircle className="h-3 w-3 text-red-600" />
                <span>{stats.cancelledAppointments} Ləğv edilib</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Son Qəbullar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="font-medium">{appointment.patientName}</div>
                  <div className="text-sm text-gray-500">
                    {appointment.doctorName} • {appointment.service}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium">{appointment.time}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {getStatusText(appointment.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
