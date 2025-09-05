"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Phone, User, LogOut, Settings } from "lucide-react"

export function Navbar() {
  const { data: session } = useSession()
  const hasSocialBenefits = session?.user?.isQazi || session?.user?.hasDisability || session?.user?.hasSocialAid

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left side - Logo and Profile */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-green-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Az</span>
              </div>
              <span className="font-bold text-xl text-green-600">Medical</span>
            </Link>

            {/* Profile chip */}
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 h-9 px-3">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-green-100 text-green-700">
                        {session.user.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{session.user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/profil" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Profil
                    </Link>
                  </DropdownMenuItem>
                  {session.user.role === "ADMIN" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="flex items-center gap-2">
                        <Settings className="h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()} className="flex items-center gap-2 text-red-600">
                    <LogOut className="h-4 w-4" />
                    Çıxış
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="ghost" size="sm">
                <Link href="/giris">Daxil ol</Link>
              </Button>
            )}
          </div>

          {/* Center - Main Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium hover:text-green-600 transition-colors">
              Ana səhifə
            </Link>
            <Link href="/xidmetler" className="text-sm font-medium hover:text-green-600 transition-colors">
              Xidmətlər
            </Link>
            <Link href="/hekimler" className="text-sm font-medium hover:text-green-600 transition-colors">
              Həkimlər
            </Link>
            <Link href="/haqqinda" className="text-sm font-medium hover:text-green-600 transition-colors">
              Haqqında
            </Link>
            <Link href="/elaqe" className="text-sm font-medium hover:text-green-600 transition-colors">
              Əlaqə
            </Link>
            <Link href="/senedler" className="text-sm font-medium hover:text-green-600 transition-colors">
              Sənədlər
            </Link>
            <Link href="/xeberler" className="text-sm font-medium hover:text-green-600 transition-colors">
              Xəbərlər
            </Link>
            {hasSocialBenefits && (
              <Link href="/sosial-yardim" className="text-sm font-medium hover:text-green-600 transition-colors">
                Sosial Yardım
              </Link>
            )}
          </div>

          {/* Right side - Contact */}
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium">+994 12 555-55-55</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
