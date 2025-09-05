import { getServerSession } from "next-auth"
import { authOptions } from "../../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"

export default async function UsersPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user || !["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
    redirect("/admin")
  }

  // Mock users data - in real app, fetch from database
  const users = [
    {
      id: "1",
      name: "Leyla Məmmədova",
      email: "leyla@example.com",
      fin: "1234567890",
      role: "PATIENT",
      isVeteran: false,
      isDisabled: false,
      hasSocialAid: false,
      createdAt: "2024-01-15",
      status: "ACTIVE",
    },
    {
      id: "2",
      name: "Dr. Rəşad Quliyev",
      email: "rashad@azmedical.az",
      fin: "0987654321",
      role: "DOCTOR",
      isVeteran: false,
      isDisabled: false,
      hasSocialAid: false,
      createdAt: "2024-01-10",
      status: "ACTIVE",
    },
    {
      id: "3",
      name: "Əli Həsənov",
      email: "ali@example.com",
      fin: "5555555555",
      role: "PATIENT",
      isVeteran: true,
      isDisabled: false,
      hasSocialAid: false,
      createdAt: "2024-01-20",
      status: "ACTIVE",
    },
  ]

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "SUPER_ADMIN":
        return "Super Admin"
      case "ADMIN":
        return "Admin"
      case "DOCTOR":
        return "Həkim"
      case "STAFF":
        return "İşçi"
      case "PATIENT":
        return "Xəstə"
      default:
        return role
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "SUPER_ADMIN":
        return "bg-purple-100 text-purple-800"
      case "ADMIN":
        return "bg-blue-100 text-blue-800"
      case "DOCTOR":
        return "bg-green-100 text-green-800"
      case "STAFF":
        return "bg-yellow-100 text-yellow-800"
      case "PATIENT":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">İstifadəçi İdarəetməsi</h1>
          <p className="text-gray-600">Sistem istifadəçilərini idarə edin</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="mr-2 h-4 w-4" />
          Yeni İstifadəçi
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Ad, email və ya FİN ilə axtarın..." className="w-full" />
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

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>İstifadəçilər ({users.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">İstifadəçi</th>
                  <th className="text-left py-3 px-4 font-medium">Rol</th>
                  <th className="text-left py-3 px-4 font-medium">FİN</th>
                  <th className="text-left py-3 px-4 font-medium">Sosial Status</th>
                  <th className="text-left py-3 px-4 font-medium">Qeydiyyat</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Əməliyyatlar</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getRoleColor(user.role)}>{getRoleLabel(user.role)}</Badge>
                    </td>
                    <td className="py-3 px-4 font-mono text-sm">{user.fin}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {user.isVeteran && (
                          <Badge variant="outline" className="text-xs">
                            Veteran
                          </Badge>
                        )}
                        {user.isDisabled && (
                          <Badge variant="outline" className="text-xs">
                            Əlil
                          </Badge>
                        )}
                        {user.hasSocialAid && (
                          <Badge variant="outline" className="text-xs">
                            Sosial
                          </Badge>
                        )}
                        {!user.isVeteran && !user.isDisabled && !user.hasSocialAid && (
                          <span className="text-gray-400 text-xs">-</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">{new Date(user.createdAt).toLocaleDateString("az-AZ")}</td>
                    <td className="py-3 px-4">
                      <Badge variant={user.status === "ACTIVE" ? "default" : "secondary"}>
                        {user.status === "ACTIVE" ? "Aktiv" : "Deaktiv"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Redaktə
                        </Button>
                        <Button variant="outline" size="sm">
                          Detallar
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
