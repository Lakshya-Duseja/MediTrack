"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, LogOut, Menu, User, Users } from "lucide-react"
import { PrescriptionScanner } from "@/components/prescription-scanner"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PatientList } from "@/components/patient-list"
import { RecentPatients } from "@/components/recent-patients"
import { EmergencyAccess } from "@/components/emergency-access"
import { SearchComponent } from "@/components/search-component"
import { AddPatientDialog } from "@/components/add-patient-dialog"
import { NotificationsDropdown } from "@/components/notifications-dropdown"
import { useAuth } from "@/lib/auth"
import { apiService } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import type { Patient, Appointment } from "@/lib/mock-database"

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const router = useRouter()
  const { user, logout } = useAuth()
  const { toast } = useToast()

  const [patients, setPatients] = useState<Patient[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [dashboardStats, setDashboardStats] = useState({
    totalPatients: 0,
    patientsSeenToday: 0,
    emergencyCases: 0,
    recordsUpdated: 0,
  })

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!user || user.userType !== "healthcare") {
        router.push("/login")
        return
      }

      try {
        setLoading(true)
        const [patientsData, appointmentsData] = await Promise.all([
          apiService.getPatients(),
          apiService.getAppointments(),
        ])

        setPatients(patientsData)
        setAppointments(appointmentsData)

        const today = new Date().toDateString()
        const todayAppointments = appointmentsData.filter(
          (apt) => new Date(apt.date).toDateString() === today && apt.status === "completed",
        )

        const emergencyAppointments = appointmentsData.filter(
          (apt) => apt.type === "emergency" && new Date(apt.date).toDateString() === today,
        )

        const recentlyUpdated = patientsData.filter((patient) =>
          patient.medicalHistory.some((record) => new Date(record.date).toDateString() === today),
        )

        setDashboardStats({
          totalPatients: patientsData.length,
          patientsSeenToday: todayAppointments.length,
          emergencyCases: emergencyAppointments.length,
          recordsUpdated: recentlyUpdated.length,
        })
      } catch (error) {
        console.error("Error loading dashboard data:", error)
        toast({
          title: "Error loading data",
          description: "Failed to load dashboard information. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [user, router, toast])

  const handleLogout = () => {
    console.log("[v0] Logging out user...")
    logout()
    router.push("/")
  }

  const handleProfileClick = () => {
    router.push("/dashboard/profile")
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium">Please log in to access the dashboard</p>
          <Button onClick={() => router.push("/login")} className="mt-4">
            Go to Login
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden bg-transparent">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <nav className="grid gap-2 text-lg font-medium">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-lg font-semibold"
                onClick={() => setIsSidebarOpen(false)}
              >
                <span className="font-bold">
                  MEDI<span className="text-green-600">TRACK</span>
                </span>
              </Link>
              <Link
                href="/dashboard"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-green-900 bg-green-50"
                onClick={() => setIsSidebarOpen(false)}
              >
                <Users className="h-5 w-5" />
                Patient Records
              </Link>
              <Link
                href="/dashboard/emergency"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:bg-muted"
                onClick={() => setIsSidebarOpen(false)}
              >
                <User className="h-5 w-5" />
                Emergency Access
              </Link>
              <Link
                href="/dashboard/profile"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:bg-muted"
                onClick={() => setIsSidebarOpen(false)}
              >
                <User className="h-5 w-5" />
                My Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <span className="font-bold hidden md:inline-block">
            MEDI<span className="text-green-600">TRACK</span>
          </span>
        </Link>
        <div className="flex-1 md:max-w-3xl">
          <SearchComponent />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-green-600 transition-colors hover:text-green-700"
            >
              Patient Records
            </Link>
            <Link
              href="/dashboard/emergency"
              className="text-sm font-medium transition-colors hover:text-foreground/80"
            >
              Emergency Access
            </Link>
          </nav>
          <NotificationsDropdown />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-full gap-1 bg-transparent">
                <Avatar className="h-6 w-6">
                  <AvatarFallback>
                    {user.firstName[0]}
                    {user.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline-block">
                  Dr. {user.firstName} {user.lastName}
                </span>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleProfileClick}>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.totalPatients.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Active patient records</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patients Seen Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.patientsSeenToday}</div>
              <p className="text-xs text-muted-foreground">Completed appointments</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emergency Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.emergencyCases}</div>
              <p className="text-xs text-muted-foreground">Today's emergency visits</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Records Updated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.recordsUpdated}</div>
              <p className="text-xs text-muted-foreground">Updated today</p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="records">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="records">Patient Records</TabsTrigger>
              <TabsTrigger value="emergency">Emergency Access</TabsTrigger>
              <TabsTrigger value="recent">Recent Patients</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex gap-2">
              <PrescriptionScanner />
              <AddPatientDialog />
            </div>
          </div>
          <TabsContent value="records" className="border-none p-0 pt-4">
            <PatientList />
          </TabsContent>
          <TabsContent value="emergency" className="border-none p-0 pt-4">
            <EmergencyAccess />
          </TabsContent>
          <TabsContent value="recent" className="border-none p-0 pt-4">
            <RecentPatients />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
