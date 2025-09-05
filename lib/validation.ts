import { z } from "zod"

export const loginSchema = z.object({
  fin: z
    .string()
    .min(7, "FIN ən azı 7 simvol olmalıdır")
    .max(10, "FIN ən çox 10 simvol ola bilər")
    .regex(/^[A-Z0-9]{7,10}$/, "FIN yalnız böyük hərf və rəqəmlərdən ibarət olmalıdır"),
  password: z.string().min(8, "Şifrə ən azı 8 simvol olmalıdır"),
})

export const registerSchema = z
  .object({
    firstName: z.string().min(2, "Ad ən azı 2 simvol olmalıdır").max(50, "Ad ən çox 50 simvol ola bilər"),
    lastName: z.string().min(2, "Soyad ən azı 2 simvol olmalıdır").max(50, "Soyad ən çox 50 simvol ola bilər"),
    fin: z
      .string()
      .min(7, "FIN ən azı 7 simvol olmalıdır")
      .max(10, "FIN ən çox 10 simvol ola bilər")
      .regex(/^[A-Z0-9]{7,10}$/, "FIN yalnız böyük hərf və rəqəmlərdən ibarət olmalıdır"),
    email: z.string().email("Düzgün e-poçt ünvanı daxil edin"),
    password: z.string().min(8, "Şifrə ən azı 8 simvol olmalıdır"),
    confirmPassword: z.string(),
    phone: z.string().optional(),
    birthDate: z.string().optional(),
    isQazi: z.boolean().default(false),
    hasDisability: z.boolean().default(false),
    hasSocialAid: z.boolean().default(false),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Şifrələr uyğun gəlmir",
    path: ["confirmPassword"],
  })

export const contactSchema = z.object({
  name: z.string().min(2, "Ad ən azı 2 simvol olmalıdır"),
  email: z.string().email("Düzgün e-poçt ünvanı daxil edin"),
  message: z.string().min(10, "Mesaj ən azı 10 simvol olmalıdır"),
})
