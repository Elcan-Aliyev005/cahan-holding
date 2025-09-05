import { PrismaClient, Role } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10)
  const admin = await prisma.user.create({
    data: {
      firstName: "Admin",
      lastName: "İstifadəçi",
      fin: "ADMIN001",
      email: "admin@azmedical.az",
      passwordHash: adminPassword,
      role: Role.ADMIN,
      phone: "+994501234567",
    },
  })

  // Create sample patient
  const patientPassword = await bcrypt.hash("patient123", 10)
  const patient = await prisma.user.create({
    data: {
      firstName: "Əli",
      lastName: "Məmmədov",
      fin: "ALI12345",
      email: "ali@example.com",
      passwordHash: patientPassword,
      role: Role.PATIENT,
      phone: "+994551234567",
      isQazi: true,
    },
  })

  // Create services
  const services = await Promise.all([
    prisma.service.create({
      data: {
        title: "Ümumi terapiya",
        description: "Ümumi sağlamlıq müayinəsi və müalicə",
        analyses: ["Qan analizi", "Sidik analizi", "EKQ"],
      },
    }),
    prisma.service.create({
      data: {
        title: "Pediatriya",
        description: "Uşaq xəstəlikləri və müalicəsi",
        analyses: ["Uşaq qan analizi", "Böyümə analizi", "Vaksinasiya"],
      },
    }),
    prisma.service.create({
      data: {
        title: "Kardiologiya",
        description: "Ürək xəstəlikləri diaqnostikası və müalicəsi",
        analyses: ["EKQ", "Exo-KQ", "Stress test"],
      },
    }),
  ])

  // Create doctors
  const doctors = await Promise.all([
    prisma.doctor.create({
      data: {
        fullName: "Dr. Leyla Həsənova",
        specialty: "Terapevt",
        bio: "15 illik təcrübəsi olan ümumi terapevt həkim",
        photoUrl: "/female-doctor.png",
        certificates: ["Terapiya sertifikatı", "Daxili xəstəliklər"],
        foreignWork: ["Johns Hopkins Hospital (ABŞ)"],
        isOnDuty: true,
        services: {
          connect: [{ id: services[0].id }],
        },
      },
    }),
    prisma.doctor.create({
      data: {
        fullName: "Dr. Rəşad Quliyev",
        specialty: "Pediatr",
        bio: "Uşaq xəstəlikləri üzrə mütəxəssis həkim",
        photoUrl: "/male-pediatrician.png",
        certificates: ["Pediatriya sertifikatı", "Uşaq immunologiyası"],
        foreignWork: ["Boston Children's Hospital (ABŞ)"],
        isOnDuty: false,
        services: {
          connect: [{ id: services[1].id }],
        },
      },
    }),
    prisma.doctor.create({
      data: {
        fullName: "Dr. Səbinə Əliyeva",
        specialty: "Kardioloq",
        bio: "Ürək xəstəlikləri üzrə ekspert həkim",
        photoUrl: "/female-cardiologist.png",
        certificates: ["Kardiologiya sertifikatı", "İnvaziv kardiologiya"],
        foreignWork: ["Mayo Clinic (ABŞ)", "Charité Berlin (Almaniya)"],
        isOnDuty: false,
        services: {
          connect: [{ id: services[2].id }],
        },
      },
    }),
  ])

  // Create time slots for doctors
  const today = new Date()
  const slots = []

  for (const doctor of doctors) {
    for (let day = 0; day < 7; day++) {
      const date = new Date(today)
      date.setDate(date.getDate() + day)

      // Morning slots (9:00 - 12:00)
      for (let hour = 9; hour < 12; hour++) {
        const start = new Date(date)
        start.setHours(hour, 0, 0, 0)
        const end = new Date(start)
        end.setHours(hour + 1, 0, 0, 0)

        slots.push({
          doctorId: doctor.id,
          start,
          end,
          isBooked: Math.random() > 0.7, // 30% chance of being booked
        })
      }

      // Afternoon slots (14:00 - 17:00)
      for (let hour = 14; hour < 17; hour++) {
        const start = new Date(date)
        start.setHours(hour, 0, 0, 0)
        const end = new Date(start)
        end.setHours(hour + 1, 0, 0, 0)

        slots.push({
          doctorId: doctor.id,
          start,
          end,
          isBooked: Math.random() > 0.7,
        })
      }
    }
  }

  await prisma.slot.createMany({ data: slots })

  // Create document types
  await Promise.all([
    prisma.documentType.create({
      data: {
        title: "Sağlamlıq arayışı",
        description: "İş yerində tələb olunan sağlamlıq vəziyyəti haqqında arayış",
      },
    }),
    prisma.documentType.create({
      data: {
        title: "İşə qəbul sənədləri",
        description: "Yeni işə başlamaq üçün tələb olunan tibbi sənədlər",
      },
    }),
    prisma.documentType.create({
      data: {
        title: "Evlilik müraciəti",
        description: "Nikah üçün tələb olunan tibbi arayış",
      },
    }),
  ])

  // Create news
  await Promise.all([
    prisma.news.create({
      data: {
        title: "Yeni kardioloji şöbəsi açıldı",
        slug: "yeni-kardioloji-sobesi",
        excerpt: "Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi fəaliyyətə başladı",
        content:
          "Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi fəaliyyətə başladı. Yeni şöbədə ən son texnologiyalar istifadə olunur.",
        tags: ["kardioloji", "yenilik", "texnologiya"],
        isActive: true,
      },
    }),
    prisma.news.create({
      data: {
        title: "Pediatriya şöbəsinin müvəqqəti köçürülməsi",
        slug: "pediatriya-kocurulmesi",
        excerpt: "Təmir işləri ilə əlaqədar pediatriya şöbəsi müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb",
        content:
          "Hörmətli pasiyentlər! Təmir işləri ilə əlaqədar pediatriya şöbəsi müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb. Heyət yeni ünvanda xidmətə davam edir.",
        tags: ["pediatriya", "köçürmə", "xəbərdarlıq"],
        isActive: true,
      },
    }),
  ])

  console.log("Seed data created successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
