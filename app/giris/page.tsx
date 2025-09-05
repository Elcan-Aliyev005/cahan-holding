"use client"

import { useState } from "react"
import { signIn, getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/lib/validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type LoginForm = {
  fin: string
  password: string
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        fin: data.fin,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        setError("root", {
          message: "FIN və ya şifrə yanlışdır",
        })
      } else {
        // Get updated session to check user role
        const session = await getSession()

        toast({
          title: "Uğurlu giriş",
          description: "Xoş gəlmisiniz!",
        })

        // Redirect based on role
        if (session?.user?.role === "ADMIN") {
          router.push("/admin")
        } else {
          router.push("/profil")
        }
      }
    } catch (error) {
      setError("root", {
        message: "Giriş zamanı xəta baş verdi",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-green-600">AzMedical</CardTitle>
          <CardDescription>Hesabınıza daxil olun</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fin">FIN</Label>
              <Input
                id="fin"
                type="text"
                placeholder="FIN nömrənizi daxil edin"
                {...register("fin")}
                className={errors.fin ? "border-red-500" : ""}
              />
              {errors.fin && <p className="text-sm text-red-600">{errors.fin.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifrə</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Şifrənizi daxil edin"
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

            {errors.root && (
              <Alert variant="destructive">
                <AlertDescription>{errors.root.message}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Giriş edilir...
                </>
              ) : (
                "Daxil ol"
              )}
            </Button>

            <div className="text-center space-y-2">
              <Link href="/sifremi-unutdum" className="text-sm text-green-600 hover:text-green-700">
                Şifrəmi unutdum
              </Link>
              <p className="text-sm text-gray-600">
                Hesabınız yoxdur?{" "}
                <Link href="/qeydiyyat" className="text-green-600 hover:text-green-700 font-medium">
                  Qeydiyyatdan keçin
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
