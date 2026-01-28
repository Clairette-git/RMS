"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { MoreVertical } from "lucide-react"

interface CoverageData {
  day: string
  covered: number
  total: number
  percentage: number
}

export function ShiftCoverage() {
  const [coverageData, setCoverageData] = useState<CoverageData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCoverageData()
  }, [])

  const fetchCoverageData = async () => {
    try {
      // Mock data - in a real app, this would calculate actual coverage
      const mockData: CoverageData[] = [
        { day: "Mon", covered: 12, total: 12, percentage: 100 },
        { day: "Tue", covered: 11, total: 12, percentage: 92 },
        { day: "Wed", covered: 12, total: 12, percentage: 100 },
        { day: "Thu", covered: 10, total: 12, percentage: 83 },
        { day: "Fri", covered: 12, total: 12, percentage: 100 },
        { day: "Sat", covered: 8, total: 10, percentage: 80 },
        { day: "Sun", covered: 7, total: 8, percentage: 88 },
      ]

      setCoverageData(mockData)
    } catch (error) {
      console.error("Failed to fetch coverage data:", error)
    } finally {
      setLoading(false)
    }
  }

  const averageCoverage =
    coverageData.length > 0
      ? Math.round(coverageData.reduce((sum, day) => sum + day.percentage, 0) / coverageData.length)
      : 0

  if (loading) {
    return (
      <Card className="bg-white border border-gray-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">Open vs Resolved Alerts</CardTitle>
            <div className="flex items-center gap-2">
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
                <option>Time range</option>
              </select>
              <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
                <option>Risk level</option>
              </select>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted animate-pulse rounded"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Open vs Resolved Alerts</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
              <option>Time range</option>
            </select>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600">
              <option>Risk level</option>
            </select>
            <button className="p-1.5 hover:bg-gray-100 rounded-lg">
              <MoreVertical className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={coverageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 12 }} />
            <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              formatter={(value, name) => [
                name === "covered" ? `${value} resolved` : `${value} open`,
                name === "covered" ? "Resolved" : "Open",
              ]}
            />
            <Bar dataKey="total" fill="#8b5cf6" name="total" radius={[4, 4, 0, 0]} />
            <Bar dataKey="covered" fill="#22d3ee" name="covered" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
