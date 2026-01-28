"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Clock } from "lucide-react"
import { useState } from "react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function EmployeeRoster() {
  const [searchTerm, setSearchTerm] = useState("")

  // Fetch employees
  const { data: employees, error: employeesError } = useSWR("/api/employees", fetcher, {
    refreshInterval: 30000,
  })

  // Fetch time entries
  const { data: timeEntries } = useSWR("/api/time-entries", fetcher, {
    refreshInterval: 10000,
  })

  // Ensure employees is always an array
  const employeeList = Array.isArray(employees) ? employees : []

  // Filter employees based on search term
  const filteredEmployees = employeeList.filter((emp: any) => {
    const fullName = `${emp.first_name} ${emp.last_name}`.toLowerCase()
    const position = emp.position?.toLowerCase() || ""
    return fullName.includes(searchTerm.toLowerCase()) || position.includes(searchTerm.toLowerCase())
  })

  // Get current time status for an employee
  const getTimeStatus = (employeeId: number) => {
    const entry = Array.isArray(timeEntries)
      ? timeEntries.find(
          (te: any) => te.employee_id === employeeId && te.clock_out_time === null
        )
      : null

    return entry
      ? {
          status: "clocked-in",
          time: new Date(entry.clock_in_time).toLocaleTimeString(),
        }
      : { status: "clocked-out", time: null }
  }

  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Employee Roster</CardTitle>
            <CardDescription className="text-gray-500">
              Current staff status and assignments
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-64 border-gray-200"
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {employeesError && (
          <p className="text-red-500">Failed to load employees. Please try again.</p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Title/Post</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Contact</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Shift</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Time In</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Time Out</th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee: any) => {
                const timeStatus = getTimeStatus(employee.id)
                return (
                  <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {employee.first_name} {employee.last_name}
                    </td>
                    <td className="py-3 px-4 text-gray-700">{employee.position}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{employee.phone}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-xs border-amber-200 bg-amber-50 text-amber-700">
                        {employee.shift_preference || "Unassigned"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {timeStatus.status === "clocked-in" ? (
                        <span className="flex items-center gap-1 text-emerald-600">
                          <Clock className="h-3 w-3" />
                          {timeStatus.time}
                        </span>
                      ) : (
                        <span className="text-gray-400">--:--</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {timeStatus.status === "clocked-out" ? "Clocked Out" : "Active"}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={employee.status === "active" ? "default" : "secondary"}
                        className={
                          employee.status === "active"
                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                            : "bg-gray-100 text-gray-700"
                        }
                      >
                        {employee.status}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
            <p className="text-gray-500 mt-2">No employees found.</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
