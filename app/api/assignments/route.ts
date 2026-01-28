import { type NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export async function GET() {
  try {
    const assignments = await query(
      `SELECT a.*, e.first_name, e.last_name, sh.shift_name, si.name as site_name
       FROM assignments a
       LEFT JOIN employees e ON a.employee_id = e.id
       LEFT JOIN shifts sh ON a.shift_id = sh.id
       LEFT JOIN sites si ON sh.site_id = si.id
       ORDER BY a.assignment_date DESC`
    )
    return NextResponse.json(assignments)
  } catch (error) {
    console.error("[v0] Assignments GET error:", error)
    return NextResponse.json({ error: "Failed to fetch assignments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const assignmentData = await request.json()
    const result = await queryOne(
      `INSERT INTO assignments (employee_id, shift_id, assignment_date, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        assignmentData.employee_id || 1,
        assignmentData.shift_id || 1,
        assignmentData.assignment_date || new Date().toISOString().split("T")[0],
        assignmentData.status || "scheduled",
      ]
    )
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("[v0] Assignments POST error:", error)
    return NextResponse.json({ error: "Failed to create assignment" }, { status: 500 })
  }
}
