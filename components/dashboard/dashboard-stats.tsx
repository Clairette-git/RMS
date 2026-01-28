"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Calendar,
  MapPin,
  BarChart3,
  Clock,
  AlertTriangle,
} from "lucide-react"

interface DashboardData {
  totalEmployees: number
  activeEmployees: number
  totalSites: number
  activeSites: number
  todayShifts: number
  coverageRate: number
  pendingAssignments: number
  alerts: number
}

export function DashboardStats() {
  const [data, setData] = useState<DashboardData>({
    totalEmployees: 0,
    activeEmployees: 0,
    totalSites: 0,
    activeSites: 0,
    todayShifts: 0,
    coverageRate: 0,
    pendingAssignments: 0,
    alerts: 0,
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [
        employeesRes,
        sitesRes,
        shiftsRes,
        assignmentsRes,
      ] = await Promise.all([
        fetch("/api/employees"),
        fetch("/api/sites"),
        fetch("/api/shifts"),
        fetch("/api/assignments"),
      ])

      const [
        employeesRaw,
        sitesRaw,
        shiftsRaw,
        assignmentsRaw,
      ] = await Promise.all([
        employeesRes.json(),
        sitesRes.json(),
        shiftsRes.json(),
        assignmentsRes.json(),
      ])

      // ✅ Normalize all API responses to arrays
      const employees = Array.isArray(employeesRaw)
        ? employeesRaw
        : employeesRaw?.data ?? []

      const sites = Array.isArray(sitesRaw)
        ? sitesRaw
        : sitesRaw?.data ?? []

      const shifts = Array.isArray(shiftsRaw)
        ? shiftsRaw
        : shiftsRaw?.data ?? []

      const assignments = Array.isArray(assignmentsRaw)
        ? assignmentsRaw
        : assignmentsRaw?.data ?? []

      const today = new Date().toISOString().split("T")[0]

      const todayAssignments = assignments.filter(
        (a: any) => a.assignment_date === today
      )

      const scheduledToday = todayAssignments.filter(
        (a: any) => a.status === "scheduled"
      )

      setData({
        totalEmployees: employees.length,
        activeEmployees: employees.filter(
          (e: any) => e.status === "active"
        ).length,

        totalSites: sites.length,
        activeSites: sites.filter(
          (s: any) => s.status === "active"
        ).length,

        todayShifts: todayAssignments.length,

        coverageRate:
          todayAssignments.length > 0
            ? Math.round(
                (scheduledToday.length / todayAssignments.length) * 100
              )
            : 100,

        pendingAssignments: assignments.filter(
          (a: any) => a.status === "scheduled"
        ).length,

        alerts: assignments.filter(
          (a: any) => a.status === "no_show"
        ).length,
      })
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: "Total Employees",
      value: data.totalEmployees,
      subtitle: `${data.activeEmployees} active`,
      icon: Users,
    },
    {
      title: "Active Sites",
      value: data.activeSites,
      subtitle: `${data.totalSites} total locations`,
      icon: MapPin,
    },
    {
      title: "Today's Shifts",
      value: data.todayShifts,
      subtitle: `${data.pendingAssignments} pending`,
      icon: Calendar,
    },
    {
      title: "Coverage Rate",
      value: `${data.coverageRate}%`,
      subtitle: "All shifts covered",
      icon: BarChart3,
    },
    {
      title: "Pending Assignments",
      value: data.pendingAssignments,
      subtitle: "Scheduled shifts",
      icon: Clock,
    },
    {
      title: "Alerts",
      value: data.alerts,
      subtitle: "Require attention",
      icon: AlertTriangle,
    },
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="bg-white border border-gray-200 hover:shadow-md transition-shadow"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-5 w-5 text-violet-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              {stat.value}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {stat.subtitle}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
