import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("[v0] Dashboard API called")

    if (!process.env.DATABASE_URL) {
      console.error("[v0] DATABASE_URL is not set")
      return NextResponse.json({ error: "Database connection not configured" }, { status: 500 })
    }

    // Fetch data from PostgreSQL tables
    const employees = await sql`SELECT * FROM employees WHERE status = 'active'`
    const sites = await sql`SELECT * FROM sites WHERE status = 'active'`
    const assignments = await sql`SELECT * FROM assignments WHERE status = 'completed'`
    const incidents = await sql`SELECT * FROM incidents WHERE status = 'open'`

    const totalEmployees = await sql`SELECT COUNT(*) as count FROM employees`
    const totalSites = await sql`SELECT COUNT(*) as count FROM sites`

    const dashboardStats = {
      totalEmployees: parseInt(totalEmployees[0]?.count || 0),
      activeEmployees: employees.length,
      totalSites: parseInt(totalSites[0]?.count || 0),
      activeSites: sites.length,
      todayShifts: assignments.length,
      coverageRate: assignments.length > 0 ? Math.round((assignments.length / totalSites[0]?.count) * 100) : 100,
      pendingAssignments: await sql`SELECT COUNT(*) as count FROM assignments WHERE status = 'scheduled'`,
      alerts: incidents.length,
    }

    return NextResponse.json(dashboardStats)
  } catch (error) {
    console.error("[v0] Dashboard API error:", error instanceof Error ? error.message : error)
    return NextResponse.json(
      { error: "Failed to fetch dashboard data", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
