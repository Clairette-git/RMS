import { Pool } from 'pg'

console.log('[v0] DATABASE_URL:', process.env.DATABASE_URL)

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function query(text: string, params?: (string | number | boolean | null)[]) {
  const result = await pool.query(text, params)
  return result.rows
}

export async function queryOne(text: string, params?: (string | number | boolean | null)[]) {
  const result = await pool.query(text, params)
  return result.rows[0]
}
