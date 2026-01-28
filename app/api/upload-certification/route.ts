import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { writeFile } from "fs/promises"
import path from "path"
import crypto from "crypto"

const sql = neon(process.env.DATABASE_URL!)


export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const siteId = formData.get("site_id")
    const file = formData.get("file") as File | null

    if (!siteId || !file) {
      return NextResponse.json(
        { error: "site_id and file are required" },
        { status: 400 }
      )
    }

    // Read file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Generate safe filename
    const ext = path.extname(file.name)
    const storedFileName = `${crypto.randomUUID()}${ext}`
    const uploadPath = path.join(
      process.cwd(),
      "public/uploads/certifications",
      storedFileName
    )

    // Save file
    await writeFile(uploadPath, buffer)

    // Save DB record
    const result = await sql`
      INSERT INTO site_certifications (
        site_id,
        file_name,
        file_url
      )
      VALUES (
        ${Number(siteId)},
        ${file.name},
        ${`/uploads/certifications/${storedFileName}`}
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error: any) {
    console.error("Certification upload error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to upload certification" },
      { status: 500 }
    )
  }
}
