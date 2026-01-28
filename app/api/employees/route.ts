import { type NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export async function GET() {
  try {
    const employees = await query(
      `SELECT * FROM employees ORDER BY first_name ASC`
    )
    return NextResponse.json(employees)
  } catch (error) {
    console.error("[v0] Employees GET error:", error)
    return NextResponse.json({ error: "Failed to fetch employees" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const result = await queryOne(
      `INSERT INTO employees (employee_id, first_name, last_name, email, phone, position, hire_date, status, hourly_rate, emergency_contact_name, emergency_contact_phone)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        data.employee_id || `EMP${Date.now()}`,
        data.first_name,
        data.last_name,
        data.email,
        data.phone,
        data.position || "Security Guard",
        data.hire_date || new Date().toISOString().split('T')[0],
        data.status || "active",
        data.hourly_rate || 0,
        data.emergency_contact_name,
        data.emergency_contact_phone,
      ]
    )
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("[v0] Employees POST error:", error)
    return NextResponse.json({ error: "Failed to create employee" }, { status: 500 })
  }
}
