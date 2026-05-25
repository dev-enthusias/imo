"use client";

import { motion } from "framer-motion";
import { 
  Calendar, 
  Bell, 
  CheckCircle2, 
  Users, 
  ChevronRight,
  Clock,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { announcements } from "@/data/announcements";
import { events } from "@/data/events";

export default function DashboardPage() {
  const stats = [
    { label: "Upcoming Events", value: "3", icon: Calendar, color: "blue" },
    { label: "New Announcements", value: "5", icon: Bell, color: "blue", badge: true },
    { label: "Dues Status", value: "Active", icon: CheckCircle2, color: "green" },
    { label: "Committee Updates", value: "2", icon: Users, color: "blue" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-8 border-none shadow-sm bg-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
              Welcome back, Emeka!
            </h2>
            <p className="text-gray-500 max-w-xl">
              Good morning. Here's what's happening with your association today.
            </p>
            <p className="text-sm text-gray-400 mt-4 font-medium">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-full opacity-[0.03] pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 0L200 100L100 200L0 100Z" fill="#3B82F6" />
            </svg>
          </div>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="p-6 hover:shadow-md transition-shadow border-gray-100">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-serif font-bold text-blue-500">
                    {stat.value}
                  </h3>
                </div>
                <div className={cn(
                  "p-3 rounded-xl",
                  stat.color === "blue" ? "bg-blue-50 text-blue-500" : "bg-green-50 text-green-500"
                )}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              {stat.badge && (
                <div className="mt-4">
                  <Badge variant="accent" className="animate-pulse">NEW</Badge>
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Announcements */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-serif font-bold text-gray-900">Recent Announcements</h4>
            <button className="text-sm text-blue-500 font-medium hover:underline">View All</button>
          </div>
          <Card className="border-gray-100 divide-y divide-gray-50 overflow-hidden">
            {announcements.map((item) => (
              <div key={item.id} className="p-5 hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-2 shrink-0",
                    item.important ? "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]" : "bg-blue-500"
                  )} />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                      {item.title}
                    </h5>
                    <p className="text-sm text-gray-500 line-clamp-1 mt-1">
                      {item.excerpt}
                    </p>
                    <span className="text-xs text-gray-400 mt-2 block">{item.date}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                </div>
              </div>
            ))}
          </Card>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-serif font-bold text-gray-900">Upcoming Events</h4>
            <button className="text-sm text-blue-500 font-medium hover:underline">Calendar</button>
          </div>
          <div className="space-y-4">
            {events.map((event) => (
              <Card key={event.id} className="p-5 border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-blue-500 rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
                    <span className="text-xl font-bold leading-none">{event.date}</span>
                    <span className="text-[10px] font-bold uppercase mt-1">{event.month}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-gray-900 truncate">{event.title}</h5>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <MapPin className="w-3.5 h-3.5 text-blue-500" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        {event.time}
                      </div>
                    </div>
                  </div>
                  <button className="hidden sm:block px-4 py-2 text-xs font-bold text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    RSVP
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Helper function for cn in this file since it's used in mapping
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
