"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { MoreVertical } from "lucide-react"

interface StatusData {
  name: string
  value: number
  color: string
  [key: string]: string | number
}

export function EmployeeStatus() {
  const [statusData, setStatusData] = useState<StatusData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEmployeeStatus()
  }, [])

  const fetchEmployeeStatus = async () => {
    try {
      const response = await fetch("/api/employees")
      if (response.ok) {
        const employees = await response.json()

        const statusCounts = employees.reduce((acc: any, emp: any) => {
          acc[emp.status] = (acc[emp.status] || 0) + 1
          return acc
        }, {})

        const data: StatusData[] = [
          { name: "Active", value: statusCounts.active || 0, color: "#8b5cf6" }, // violet
          { name: "On Leave", value: statusCounts.on_leave || 0, color: "#22d3ee" }, // cyan
          { name: "Inactive", value: statusCounts.inactive || 0, color: "#ec4899" }, // pink
        ].filter((item) => item.value > 0)

        setStatusData(data)
      }
    } catch (error) {
      console.error("Failed to fetch employee status:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted animate-pulse rounded"></div>
        </CardContent>
      </Card>
    )
  }

  if (statusData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground">No employee data available</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Employee Status Distribution</CardTitle>
            <p className="text-sm text-gray-500 mt-1">By status</p>
          </div>
          <button className="p-1.5 hover:bg-gray-100 rounded-lg">
            <MoreVertical className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-8">
          <ResponsiveContainer width="50%" height={200}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                stroke="#ffffff"
                strokeWidth={3}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-3">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
