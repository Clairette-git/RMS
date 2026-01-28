import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { ShiftCoverage } from "@/components/dashboard/shift-coverage"
import { EmployeeStatus } from "@/components/dashboard/employee-status"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { UpcomingShifts } from "@/components/dashboard/upcoming-shifts"
import { EmployeeRoster } from "@/components/dashboard/employee-roster"
import { ReportsOverview } from "@/components/dashboard/reports-overview"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-purple-50">
      <header className="border-b border-border bg-white shadow-sm">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Current View / Main Account Default</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* Key Metrics */}
          <DashboardStats />

          {/* Quick Actions */}
          <QuickActions />

          <EmployeeRoster />

          <ReportsOverview />

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts and Analytics */}
            <div className="lg:col-span-2 space-y-6">
              <ShiftCoverage />
              <EmployeeStatus />
            </div>

            {/* Right Column - Activity and Upcoming */}
            <div className="space-y-6">
              <UpcomingShifts />
              <RecentActivity />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
