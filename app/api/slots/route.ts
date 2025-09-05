import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const doctorId = searchParams.get("doctorId")
    const date = searchParams.get("date")

    if (!doctorId) {
      return NextResponse.json({ error: "Doctor ID is required" }, { status: 400 })
    }

    const whereClause: any = {
      doctorId,
      isBooked: false,
    }

    if (date) {
      const startOfDay = new Date(date)
      startOfDay.setHours(0, 0, 0, 0)

      const endOfDay = new Date(date)
      endOfDay.setHours(23, 59, 59, 999)

      whereClause.start = {
        gte: startOfDay,
        lte: endOfDay,
      }
    }

    const slots = await prisma.slot.findMany({
      where: whereClause,
      orderBy: {
        start: "asc",
      },
    })

    return NextResponse.json(slots)
  } catch (error) {
    console.error("Error fetching slots:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
