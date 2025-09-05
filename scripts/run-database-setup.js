import { readFile } from "fs/promises"
import { join } from "path"
import Database from "better-sqlite3"

async function setupDatabase() {
  console.log("[v0] Starting database setup...")

  try {
    // Create database connection
    const db = new Database("./prisma/dev.db")

    console.log("[v0] Database connection established")

    // Read and execute table creation script
    const createTablesSQL = await readFile(join(process.cwd(), "scripts", "01-create-tables.sql"), "utf-8")

    console.log("[v0] Executing table creation script...")
    db.exec(createTablesSQL)
    console.log("[v0] Tables created successfully")

    // Read and execute seed data script
    const seedDataSQL = await readFile(join(process.cwd(), "scripts", "02-seed-data.sql"), "utf-8")

    console.log("[v0] Executing seed data script...")
    db.exec(seedDataSQL)
    console.log("[v0] Seed data inserted successfully")

    // Verify data insertion
    const userCount = db.prepare("SELECT COUNT(*) as count FROM User").get()
    const doctorCount = db.prepare("SELECT COUNT(*) as count FROM Doctor").get()
    const serviceCount = db.prepare("SELECT COUNT(*) as count FROM Service").get()
    const newsCount = db.prepare("SELECT COUNT(*) as count FROM News").get()

    console.log("[v0] Database setup completed successfully!")
    console.log(`[v0] - Users: ${userCount.count}`)
    console.log(`[v0] - Doctors: ${doctorCount.count}`)
    console.log(`[v0] - Services: ${serviceCount.count}`)
    console.log(`[v0] - News articles: ${newsCount.count}`)

    db.close()
  } catch (error) {
    console.error("[v0] Database setup failed:", error)
    throw error
  }
}

// Run the setup
setupDatabase()
