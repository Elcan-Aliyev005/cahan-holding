"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "@/lib/validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2, Shield } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type RegisterForm = {
  firstName: string
  lastName: string
  fin: string
  email: string
  password: string
  confirmPassword: string
  phone?: string
  birthDate?: string
  isQazi: boolean
  hasDisability: boolean
  hasSocialAid: boolean
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    watch,
    setValue,
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      isQazi: false,
      hasDisability: false,
      hasSocialAid: false,
    },
  })

  const watchedValues = watch(["isQazi", "hasDisability", "hasSocialAid"])
  const hasSocialBenefits = watchedValues.some(Boolean)

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        setError("root", {
          message: result.error || "Qeydiyyat zamanı xəta baş verdi",
        })
        return
      }

      toast({
        title: "Qeydiyyat uğurlu",
        description: "Hesabınız yaradıldı. İndi daxil ola bilərsiniz.",
      })

      router.push("/giris")
    } catch (error) {
      setError("root", {
        message: "Qeydiyyat zamanı xəta baş verdi",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-green-600">AzMedical</CardTitle>
          <CardDescription>Yeni hesab yaradın</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Ad</Label>
                <Input
                  id="firstName"
                  placeholder="Adınız"
                  {...register("firstName")}
                  className={errors.firstName ? "border-red-500" : ""}
                />
                {errors.firstName && <p className="text-sm text-red-600">{errors.firstName.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Soyad</Label>
                <Input
                  id="lastName"
                  placeholder="Soyadınız"
                  {...register("lastName")}
                  className={errors.lastName ? "border-red-500" : ""}
                />
                {errors.lastName && <p className="text-sm text-red-600">{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fin">FIN</Label>
              <Input
                id="fin"
                placeholder="FIN nömrəniz (məs: ABC1234567)"
                {...register("fin")}
                className={errors.fin ? "border-red-500" : ""}
              />
              {errors.fin && <p className="text-sm text-red-600">{errors.fin.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-poçt</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                {...register("email")}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifrə</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Ən azı 8 simvol"
                  {...register("password")}
                  className={errors.password ? "border-red-500 pr-10" : "pr-10"}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Şifrə təkrarı</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Şifrənizi təkrar edin"
                  {...register("confirmPassword")}
                  className={errors.confirmPassword ? "border-red-500 pr-10" : "pr-10"}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Telefon (ixtiyari)</Label>
                <Input id="phone" placeholder="+994501234567" {...register("phone")} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Doğum tarixi (ixtiyari)</Label>
                <Input id="birthDate" type="date" {...register("birthDate")} />
              </div>
            </div>

            {/* Social Benefits Section */}
            <div className="space-y-3 p-4 bg-blue-50 rounded-lg border">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <Label className="text-sm font-medium text-blue-900">Sosial status (ixtiyari)</Label>
              </div>
              <p className="text-xs text-blue-700">
                Bu məlumatlar sizə xüsusi endirimlər təqdim etmək üçün istifadə olunur
              </p>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isQazi"
                    checked={watch("isQazi")}
                    onCheckedChange={(checked) => setValue("isQazi", !!checked)}
                  />
                  <Label htmlFor="isQazi" className="text-sm">
                    Qazi
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasDisability"
                    checked={watch("hasDisability")}
                    onCheckedChange={(checked) => setValue("hasDisability", !!checked)}
                  />
                  <Label htmlFor="hasDisability" className="text-sm">
                    Əlillik var
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasSocialAid"
                    checked={watch("hasSocialAid")}
                    onCheckedChange={(checked) => setValue("hasSocialAid", !!checked)}
                  />
                  <Label htmlFor="hasSocialAid" className="text-sm">
                    Sosial yardım alıram
                  </Label>
                </div>
              </div>

              {hasSocialBenefits && (
                <Alert className="bg-green-50 border-green-200">
                  <Shield className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">Sizə xüsusi endirimlər tətbiq ediləcək</AlertDescription>
                </Alert>
              )}
            </div>

            {errors.root && (
              <Alert variant="destructive">
                <AlertDescription>{errors.root.message}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Qeydiyyat edilir...
                </>
              ) : (
                "Qeydiyyatdan keç"
              )}
            </Button>

            <p className="text-center text-sm text-gray-600">
              Artıq hesabınız var?{" "}
              <Link href="/giris" className="text-green-600 hover:text-green-700 font-medium">
                Daxil olun
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
