import type React from "react"
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/giris")
  }

  // Check if user has admin access
  const userRole = session.user.role
  const allowedRoles = ["SUPER_ADMIN", "ADMIN", "DOCTOR", "STAFF"]

  if (!allowedRoles.includes(userRole)) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader user={session.user} />
      <div className="flex">
        <AdminSidebar userRole={userRole} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
