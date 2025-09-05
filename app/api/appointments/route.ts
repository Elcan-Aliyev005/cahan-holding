import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const appointments = await prisma.appointment.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        doctor: true,
        service: true,
        payment: true,
      },
      orderBy: {
        start: "desc",
      },
    })

    return NextResponse.json(appointments)
  } catch (error) {
    console.error("Error fetching appointments:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { doctorId, serviceId, slotId, notes } = body

    // Get the slot details
    const slot = await prisma.slot.findUnique({
      where: { id: slotId },
    })

    if (!slot || slot.isBooked) {
      return NextResponse.json({ error: "Slot not available" }, { status: 400 })
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        userId: session.user.id,
        doctorId,
        serviceId,
        start: slot.start,
        end: slot.end,
        notes: notes || null,
        status: "PENDING",
      },
      include: {
        doctor: true,
        service: true,
      },
    })

    // Mark slot as booked
    await prisma.slot.update({
      where: { id: slotId },
      data: { isBooked: true },
    })

    return NextResponse.json(appointment)
  } catch (error) {
    console.error("Error creating appointment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
