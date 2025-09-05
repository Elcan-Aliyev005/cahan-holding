import Database from "better-sqlite3"

function verifyDatabase() {
  console.log("[v0] Verifying database structure and data...")

  try {
    const db = new Database("./prisma/dev.db")

    // Check tables exist
    const tables = db
      .prepare(`
      SELECT name FROM sqlite_master 
      WHERE type='table' AND name NOT LIKE 'sqlite_%'
      ORDER BY name
    `)
      .all()

    console.log("[v0] Database tables:")
    tables.forEach((table) => {
      console.log(`[v0] - ${table.name}`)
    })

    // Check sample data
    const users = db.prepare("SELECT id, firstName, lastName, role FROM User LIMIT 5").all()
    const doctors = db.prepare("SELECT id, fullName, specialty FROM Doctor LIMIT 5").all()
    const services = db.prepare("SELECT id, title, price FROM Service LIMIT 5").all()

    console.log("\n[v0] Sample data verification:")
    console.log("[v0] Users:", users)
    console.log("[v0] Doctors:", doctors)
    console.log("[v0] Services:", services)

    // Check relationships
    const doctorServices = db
      .prepare(`
      SELECT d.fullName, s.title 
      FROM Doctor d
      JOIN _DoctorToService ds ON d.id = ds.A
      JOIN Service s ON ds.B = s.id
      LIMIT 10
    `)
      .all()

    console.log("[v0] Doctor-Service relationships:", doctorServices)

    db.close()
    console.log("\n[v0] Database verification completed successfully!")
  } catch (error) {
    console.error("[v0] Database verification failed:", error)
    throw error
  }
}

// Run verification
verifyDatabase()
