"use client"

import { useState, useEffect } from "react"
import { Bell, Clock, AlertTriangle, CheckCircle, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"

const initialNotifications = [
  {
    id: 1,
    type: "urgent",
    category: "emergency",
    title: "Emergency Patient Alert",
    message: "Patient P12355 requires immediate attention in Room 204",
    time: "2 min ago",
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    read: false,
    priority: "high",
    actionRequired: true,
  },
  {
    id: 2,
    type: "reminder",
    category: "appointment",
    title: "Appointment Reminder",
    message: "Priya Singh - Follow-up at 3:00 PM today",
    time: "15 min ago",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false,
    priority: "medium",
    actionRequired: false,
  },
  {
    id: 3,
    type: "info",
    category: "lab",
    title: "Lab Results Available",
    message: "Blood work results for Amit Patel are ready for review",
    time: "1 hour ago",
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    read: true,
    priority: "low",
    actionRequired: false,
  },
  {
    id: 4,
    type: "system",
    category: "system",
    title: "System Maintenance",
    message: "MediTrack will undergo scheduled maintenance tonight at 11 PM",
    time: "2 hours ago",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
    priority: "low",
    actionRequired: false,
  },
  {
    id: 5,
    type: "urgent",
    category: "medication",
    title: "Medication Alert",
    message: "Drug interaction detected for Patient M78901",
    time: "3 hours ago",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: false,
    priority: "high",
    actionRequired: true,
  },
]

interface NotificationsDropdownProps {
  userType?: "healthcare" | "patient"
}

export function NotificationsDropdown({ userType = "healthcare" }: NotificationsDropdownProps) {
  const [notificationList, setNotificationList] = useState(initialNotifications)
  const [filter, setFilter] = useState("all")
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [emailEnabled, setEmailEnabled] = useState(true)

  const unreadCount = notificationList.filter((n) => !n.read).length
  const urgentCount = notificationList.filter((n) => !n.read && n.priority === "high").length

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new notifications
      if (Math.random() > 0.8) {
        const newNotification = {
          id: Date.now(),
          type: "info",
          category: "system",
          title: "New Update",
          message: "A new patient record has been updated",
          time: "Just now",
          timestamp: new Date(),
          read: false,
          priority: "low" as const,
          actionRequired: false,
        }
        setNotificationList((prev) => [newNotification, ...prev])

        // Play notification sound if enabled
        if (soundEnabled) {
          // In a real app, you'd play an actual sound file
          console.log("🔔 Notification sound played")
        }
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [soundEnabled])

  const markAsRead = (id: number) => {
    setNotificationList((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotificationList((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAllNotifications = () => {
    setNotificationList([])
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "reminder":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "info":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500"
      case "medium":
        return "border-l-yellow-500"
      default:
        return "border-l-gray-300"
    }
  }

  const filteredNotifications = notificationList.filter((notification) => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.read
    if (filter === "urgent") return notification.priority === "high"
    return notification.category === filter
  })

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full relative bg-transparent">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant={urgentCount > 0 ? "destructive" : "default"}
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs animate-pulse"
            >
              {unreadCount}
            </Badge>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96">
        <Tabs defaultValue="notifications" className="w-full">
          <div className="flex items-center justify-between p-2">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="notifications" className="mt-0">
            <div className="flex items-center justify-between p-2 border-b">
              <DropdownMenuLabel className="p-0">Notifications ({unreadCount} unread)</DropdownMenuLabel>
              <div className="flex gap-1">
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs h-7">
                    Mark all read
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={clearAllNotifications} className="text-xs h-7">
                  Clear all
                </Button>
              </div>
            </div>

            <div className="p-2 border-b">
              <div className="flex gap-1 flex-wrap">
                <Button
                  variant={filter === "all" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter("all")}
                  className="text-xs h-7"
                >
                  All
                </Button>
                <Button
                  variant={filter === "unread" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter("unread")}
                  className="text-xs h-7"
                >
                  Unread
                </Button>
                <Button
                  variant={filter === "urgent" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter("urgent")}
                  className="text-xs h-7"
                >
                  Urgent
                </Button>
                <Button
                  variant={filter === "emergency" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter("emergency")}
                  className="text-xs h-7"
                >
                  Emergency
                </Button>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-3 p-3 cursor-pointer border-l-2 ${getPriorityColor(notification.priority)} ${
                    !notification.read ? "bg-blue-50" : ""
                  } hover:bg-gray-50 group`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="mt-0.5">{getIcon(notification.type)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium">{notification.title}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteNotification(notification.id)
                        }}
                        className="opacity-0 group-hover:opacity-100 h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">{notification.message}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                      {notification.actionRequired && (
                        <Badge variant="outline" className="text-xs">
                          Action Required
                        </Badge>
                      )}
                    </div>
                  </div>
                  {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>}
                </div>
              ))}
              {filteredNotifications.length === 0 && (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  {filter === "all" ? "No notifications" : `No ${filter} notifications`}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <div className="p-4 space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-3">Notification Preferences</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm">Sound Notifications</label>
                      <p className="text-xs text-muted-foreground">Play sound for new notifications</p>
                    </div>
                    <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm">Email Notifications</label>
                      <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch checked={emailEnabled} onCheckedChange={setEmailEnabled} />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3">Notification Types</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Emergency Alerts</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Appointment Reminders</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Lab Results</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">System Updates</span>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>

              <Button className="w-full" size="sm">
                Save Preferences
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
