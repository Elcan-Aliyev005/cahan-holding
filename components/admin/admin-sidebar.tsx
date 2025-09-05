"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Stethoscope,
  Calendar,
  CreditCard,
  FileText,
  Newspaper,
  Settings,
  Shield,
} from "lucide-react"

interface AdminSidebarProps {
  userRole: string
}

export function AdminSidebar({ userRole }: AdminSidebarProps) {
  const pathname = usePathname()

  const menuItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      roles: ["SUPER_ADMIN", "ADMIN", "DOCTOR", "STAFF"],
    },
    {
      title: "İstifadəçilər",
      href: "/admin/users",
      icon: Users,
      roles: ["SUPER_ADMIN", "ADMIN"],
    },
    {
      title: "Həkimlər",
      href: "/admin/doctors",
      icon: Stethoscope,
      roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
    },
    {
      title: "Xidmətlər",
      href: "/admin/services",
      icon: UserCheck,
      roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
    },
    {
      title: "Qəbullar",
      href: "/admin/appointments",
      icon: Calendar,
      roles: ["SUPER_ADMIN", "ADMIN", "DOCTOR", "STAFF"],
    },
    {
      title: "Ödənişlər",
      href: "/admin/payments",
      icon: CreditCard,
      roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
    },
    {
      title: "Sənədlər",
      href: "/admin/documents",
      icon: FileText,
      roles: ["SUPER_ADMIN", "ADMIN", "DOCTOR", "STAFF"],
    },
    {
      title: "Xəbərlər",
      href: "/admin/news",
      icon: Newspaper,
      roles: ["SUPER_ADMIN", "ADMIN", "STAFF"],
    },
    {
      title: "Tənzimləmələr",
      href: "/admin/settings",
      icon: Settings,
      roles: ["SUPER_ADMIN", "ADMIN"],
    },
    {
      title: "Sistem",
      href: "/admin/system",
      icon: Shield,
      roles: ["SUPER_ADMIN"],
    },
  ]

  const filteredMenuItems = menuItems.filter((item) => item.roles.includes(userRole))

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4 space-y-2">
        {filteredMenuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
