import { type NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export async function GET() {
  try {
    const sites = await query(
      `SELECT * FROM sites ORDER BY name ASC`
    )
    return NextResponse.json(sites)
  } catch (error) {
    console.error("[v0] Sites GET error:", error)
    return NextResponse.json(
      { error: "Failed to fetch sites" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const result = await queryOne(
      `
      INSERT INTO sites (
        site_code,
        name,
        address,
        city,
        country,
        contact_person,
        contact_phone,
        contact_email,
        status
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *
      `,
      [
        data.site_code || `SITE${Date.now()}`,
        data.name,
        data.address || data.location || null,
        data.city || null,
        data.country || null,
        data.contact_person || data.contact || null,
        data.contact_phone || null,
        data.contact_email || null,
        data.status || "active",
      ]
    )

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error("[v0] Sites POST error:", error)
    return NextResponse.json(
      { error: "Failed to create site" },
      { status: 500 }
    )
  }
}
