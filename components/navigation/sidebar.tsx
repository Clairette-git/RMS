"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  MapPin,
  Calendar,
  UserCheck,
  CheckSquare,
  MessageSquare,
  Clock,
  Shield,
  Route,
  UserX,
  Plane,
  AlertTriangle,
  Settings,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Sites", href: "/sites", icon: MapPin },
  { name: "Shifts", href: "/shifts", icon: Calendar },
  { name: "Assignments", href: "/assignments", icon: UserCheck },
  { name: "Checkpoints", href: "/checkpoints", icon: CheckSquare },
  { name: "Incidents", href: "/incidents", icon: AlertTriangle },
  { name: "Patrols", href: "/patrols", icon: Route },
  { name: "Communications", href: "/communications", icon: MessageSquare },
  { name: "Time & Attendance", href: "/time-attendance", icon: Clock },
  { name: "Offs", href: "/offs", icon: UserX },
  { name: "Leaves", href: "/leaves", icon: Plane },
  { name: "Client Portal", href: "/client-portal", icon: Shield },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-semibold text-gray-900">R M S</span>
      </div>

      {/* User Profile */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-600 font-semibold">
            UA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Ange Clairette Uwishema</p>
            <p className="text-xs text-gray-500 truncate">u.angeclairette@centurionafrica.rw</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive ? "bg-violet-50 text-violet-600" : "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-gray-200 p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
     
      </div>
    </div>
  )
}
