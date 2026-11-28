"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, LogOut, Menu, Search, User, FileText, Calendar, Activity, Clock } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { NotificationsDropdown } from "@/components/notifications-dropdown"
import { useAuth } from "@/lib/auth"
import { apiService } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import type { Patient, Appointment } from "@/lib/mock-database"

export default function PatientDashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const { user, logout } = useAuth()
  const { toast } = useToast()

  const [patient, setPatient] = useState<Patient | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPatientData = async () => {
      if (!user || user.userType !== "patient") {
        router.push("/patient-login")
        return
      }

      try {
        setLoading(true)
        const [patientData, appointmentData] = await Promise.all([
          apiService.getCurrentPatient(),
          apiService.getAppointments(),
        ])

        setPatient(patientData)
        setAppointments(appointmentData)
      } catch (error) {
        console.error("Error loading patient data:", error)
        toast({
          title: "Error loading data",
          description: "Failed to load your medical information. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadPatientData()
  }, [user, router, toast])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Implement search logic here
      console.log("Searching for:", searchQuery)
    }
  }

  const getNextAppointment = () => {
    const upcoming = appointments
      .filter((apt) => apt.status === "scheduled" && new Date(apt.date) > new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    return upcoming[0]
  }

  const getLastCheckup = () => {
    const completed = appointments
      .filter((apt) => apt.status === "completed")
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return completed[0]
  }

  const getActiveMedications = () => {
    return patient?.medications?.filter((med) => !med.endDate || new Date(med.endDate) > new Date()) || []
  }

  const calculateHealthScore = () => {
    if (!patient?.vitals?.length) return 0
    const latestVital = patient.vitals[patient.vitals.length - 1]
    // Simple health score calculation based on vitals
    let score = 100
    if (latestVital.bloodPressure.systolic > 140) score -= 15
    if (latestVital.bloodPressure.diastolic > 90) score -= 10
    if (latestVital.heartRate > 100 || latestVital.heartRate < 60) score -= 10
    return Math.max(score, 0)
  }

  const nextAppointment = getNextAppointment()
  const lastCheckup = getLastCheckup()
  const activeMedications = getActiveMedications()
  const healthScore = calculateHealthScore()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium">Unable to load patient data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Try Again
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
                href="/patient-dashboard"
                className="flex items-center gap-2 text-lg font-semibold"
                onClick={() => setIsSidebarOpen(false)}
              >
                <span className="font-bold">
                  MEDI<span className="text-green-600">TRACK</span>
                </span>
              </Link>
              <Link
                href="/patient-dashboard"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-green-900 bg-green-50"
                onClick={() => setIsSidebarOpen(false)}
              >
                <FileText className="h-5 w-5" />
                My Records
              </Link>
              <Link
                href="/patient-dashboard/appointments"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:bg-muted"
                onClick={() => setIsSidebarOpen(false)}
              >
                <Calendar className="h-5 w-5" />
                Appointments
              </Link>
              <Link
                href="/patient-dashboard/profile"
                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:bg-muted"
                onClick={() => setIsSidebarOpen(false)}
              >
                <User className="h-5 w-5" />
                My Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <Link href="/patient-dashboard" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <span className="font-bold hidden md:inline-block">
            MEDI<span className="text-green-600">TRACK</span>
          </span>
        </Link>
        <form onSubmit={handleSearch} className="relative flex-1 md:grow-0 md:w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search your medical records..."
            className="w-full pl-8 md:w-80"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        <nav className="hidden gap-2 md:flex md:items-center">
          <Link
            href="/patient-dashboard"
            className="text-sm font-medium text-green-600 transition-colors hover:text-green-700"
          >
            My Records
          </Link>
          <Link
            href="/patient-dashboard/appointments"
            className="text-sm font-medium transition-colors hover:text-foreground/80"
          >
            Appointments
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <NotificationsDropdown userType="patient" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-full gap-1 bg-transparent">
                <Avatar className="h-6 w-6">
                  <AvatarFallback>
                    {patient.firstName[0]}
                    {patient.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline-block">
                  {patient.firstName} {patient.lastName}
                </span>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/patient-dashboard/profile" className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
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
              <CardTitle className="text-sm font-medium">Next Appointment</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {nextAppointment ? (
                <>
                  <div className="text-2xl font-bold">
                    {new Date(nextAppointment.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {nextAppointment.doctorName} - {nextAppointment.time}
                  </p>
                </>
              ) : (
                <>
                  <div className="text-2xl font-bold">No upcoming</div>
                  <p className="text-xs text-muted-foreground">Schedule an appointment</p>
                </>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Checkup</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {lastCheckup ? (
                <>
                  <div className="text-2xl font-bold">
                    {new Date(lastCheckup.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground">{lastCheckup.type}</p>
                </>
              ) : (
                <>
                  <div className="text-2xl font-bold">No records</div>
                  <p className="text-xs text-muted-foreground">No previous checkups</p>
                </>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeMedications.length}</div>
              <p className="text-xs text-muted-foreground">Active medications</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Score</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{healthScore}/100</div>
              <p className="text-xs text-muted-foreground">Based on recent vitals</p>
            </CardContent>
          </Card>
        </div>
        <Tabs defaultValue="records">
          <div className="flex items-center">
            <TabsList>
              <TabsTrigger value="records">Medical Records</TabsTrigger>
              <TabsTrigger value="medications">Medications</TabsTrigger>
              <TabsTrigger value="reports">Test Reports</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="records" className="border-none p-0 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Medical History</CardTitle>
                <CardDescription>View your complete medical history and records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Recent Medical Records</h3>
                    <div className="rounded-md border">
                      <div className="grid grid-cols-4 p-3 text-sm font-medium border-b">
                        <div>Date</div>
                        <div>Doctor</div>
                        <div>Diagnosis</div>
                        <div>Treatment</div>
                      </div>
                      {patient.medicalHistory.length > 0 ? (
                        patient.medicalHistory.slice(0, 5).map((record, index) => (
                          <div
                            key={record.id}
                            className={`grid grid-cols-4 p-3 text-sm ${index % 2 === 1 ? "bg-muted/50" : ""}`}
                          >
                            <div>{new Date(record.date).toLocaleDateString()}</div>
                            <div>{record.doctorName}</div>
                            <div>{record.diagnosis}</div>
                            <div>{record.treatment}</div>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 text-sm text-muted-foreground text-center">No medical records found</div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Allergies</h3>
                    <div className="flex flex-wrap gap-2">
                      {patient.allergies.length > 0 ? (
                        patient.allergies.map((allergy) => (
                          <Badge
                            key={allergy.id}
                            variant={allergy.severity === "severe" ? "destructive" : "outline"}
                            className="text-sm"
                          >
                            {allergy.allergen} ({allergy.severity})
                          </Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No known allergies</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="medications" className="border-none p-0 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Current Medications</CardTitle>
                <CardDescription>Your active prescriptions and medications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="grid grid-cols-5 p-3 text-sm font-medium border-b">
                    <div className="col-span-2">Medication</div>
                    <div>Dosage</div>
                    <div>Frequency</div>
                    <div>Prescribed</div>
                  </div>
                  {activeMedications.length > 0 ? (
                    activeMedications.map((medication, index) => (
                      <div
                        key={medication.id}
                        className={`grid grid-cols-5 p-3 text-sm ${index % 2 === 1 ? "bg-muted/50" : ""}`}
                      >
                        <div className="col-span-2">{medication.name}</div>
                        <div>{medication.dosage}</div>
                        <div>{medication.frequency}</div>
                        <div>{new Date(medication.startDate).toLocaleDateString()}</div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-sm text-muted-foreground text-center">No active medications</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reports" className="border-none p-0 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Test Reports</CardTitle>
                <CardDescription>Your laboratory and diagnostic test results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="grid grid-cols-4 p-3 text-sm font-medium border-b">
                    <div>Date</div>
                    <div>Test</div>
                    <div>Result</div>
                    <div>Actions</div>
                  </div>
                  {patient.vitals.length > 0 ? (
                    patient.vitals.slice(0, 5).map((vital, index) => (
                      <div
                        key={vital.id}
                        className={`grid grid-cols-4 p-3 text-sm ${index % 2 === 1 ? "bg-muted/50" : ""}`}
                      >
                        <div>{new Date(vital.date).toLocaleDateString()}</div>
                        <div>Vital Signs</div>
                        <div>
                          BP: {vital.bloodPressure.systolic}/{vital.bloodPressure.diastolic}, HR: {vital.heartRate}
                        </div>
                        <div>
                          <Button variant="link" className="p-0 h-auto text-green-600">
                            View
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-sm text-muted-foreground text-center">No test reports available</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
