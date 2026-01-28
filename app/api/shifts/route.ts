import { type NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export async function GET() {
  try {
    const shifts = await query(`
      SELECT 
        s.*,
        si.name AS site_name
      FROM shifts s
      LEFT JOIN sites si ON s.site_id = si.id
      ORDER BY s.start_time ASC
    `)

    return NextResponse.json(shifts)
  } catch (error) {
    console.error("[v0] Shifts GET error:", error)
    return NextResponse.json(
      { error: "Failed to fetch shifts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const result = await queryOne(
      `
      INSERT INTO shifts (
    site_id,
    shift_name,
    start_time,
    end_time,
    days_of_week,
    required_guards,
    special_requirements,
    status
  )
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
  RETURNING *
  `,
  [
    data.site_id,
    data.shift_name,
    data.start_time,
    data.end_time,
    data.days_of_week,          
    data.required_guards || 1,
    data.special_requirements || null,
    data.status || "active",
  ]
)

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("[v0] Shifts POST error:", error)
    return NextResponse.json(
      { error: "Failed to create shift" },
      { status: 500 }
    )
  }
  
}
