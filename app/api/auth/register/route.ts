import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { registerSchema } from "@/lib/validation"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = registerSchema.parse(body)

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ fin: validatedData.fin }, { email: validatedData.email }],
      },
    })

    if (existingUser) {
      return NextResponse.json({ error: "Bu FIN və ya e-poçt artıq qeydiyyatdan keçib" }, { status: 400 })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(validatedData.password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        fin: validatedData.fin,
        email: validatedData.email,
        passwordHash,
        phone: validatedData.phone || null,
        birthDate: validatedData.birthDate ? new Date(validatedData.birthDate) : null,
        isQazi: validatedData.isQazi,
        hasDisability: validatedData.hasDisability,
        hasSocialAid: validatedData.hasSocialAid,
      },
    })

    return NextResponse.json({
      message: "Qeydiyyat uğurla tamamlandı",
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        fin: user.fin,
        email: user.email,
      },
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Qeydiyyat zamanı xəta baş verdi" }, { status: 500 })
  }
}
