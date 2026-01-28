import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Calendar, MapPin, BarChart3 } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Add Employee",
      description: "Register new security personnel",
      href: "/employees",
      icon: Users,
      gradient: "bg-gradient-to-br from-violet-600 to-violet-700",
    },
    {
      title: "Create Shift",
      description: "Schedule new security shifts",
      href: "/shifts",
      icon: Calendar,
      gradient: "bg-gradient-to-br from-violet-600 to-violet-700",
    },
    {
      title: "Add Site",
      description: "Register new security location",
      href: "/sites",
      icon: MapPin,
      gradient: "bg-gradient-to-br from-violet-600 to-violet-700",
    },
    {
      title: "Make Assignment",
      description: "Assign guards to shifts",
      href: "/assignments",
      icon: BarChart3,
      gradient: "bg-gradient-to-br from-violet-600 to-violet-700",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <Link key={index} href={action.href}>
            <Button
              className={`w-full h-24 flex flex-col items-center justify-center gap-2 ${action.gradient} text-white hover:opacity-90 transition-opacity shadow-lg`}
            >
              <action.icon className="h-6 w-6" />
              <div className="text-center">
                <div className="font-semibold text-sm">{action.title}</div>
                <div className="text-xs opacity-90">{action.description}</div>
              </div>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  )
}
