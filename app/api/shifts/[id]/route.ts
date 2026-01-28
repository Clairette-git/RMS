import { type NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const shiftData = await request.json()
    const shiftId = Number.parseInt(params.id)

    const result = await queryOne(
      `UPDATE shifts 
       SET site_id = $1, shift_name = $2, start_time = $3, end_time = $4, days_of_week = $5, required_guards = $6, special_requirements = $7, status = $8 
       WHERE id = $9 
       RETURNING *`,
      [
        shiftData.site_id,
        shiftData.shift_name,
        shiftData.start_time,
        shiftData.end_time,
        JSON.stringify(shiftData.days_of_week),
        shiftData.required_guards,
        shiftData.special_requirements,
        shiftData.status,
        shiftId,
      ],
    )

    if (!result) {
      return NextResponse.json({ error: "Shift not found" }, { status: 404 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Shift PUT error:", error)
    return NextResponse.json({ error: "Failed to update shift" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const shiftId = Number.parseInt(params.id)

    await query("DELETE FROM shifts WHERE id = $1", [shiftId])

    return NextResponse.json({ message: "Shift deleted successfully" })
  } catch (error) {
    console.error(" Shift DELETE error:", error)
    return NextResponse.json({ error: "Failed to delete shift" }, { status: 500 })
  }
}
