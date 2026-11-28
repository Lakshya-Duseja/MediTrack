"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, MapPin, Phone, Plus, Search } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

export default function PatientAppointmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showBookingDialog, setShowBookingDialog] = useState(false)
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null)
  const { toast } = useToast()

  const handleCallDoctor = (doctorName: string, phone = "+91-9876543210") => {
    toast({
      title: "Calling Doctor",
      description: `Connecting you to ${doctorName} at ${phone}`,
    })
    // In a real app, this would initiate a call
    window.open(`tel:${phone}`, "_self")
  }

  const handleReschedule = (appointmentId: string) => {
    setSelectedAppointment(appointmentId)
    setShowRescheduleDialog(true)
  }

  const handleCancel = (appointmentId: string, doctorName: string) => {
    toast({
      title: "Appointment Cancelled",
      description: `Your appointment with ${doctorName} has been cancelled successfully.`,
      variant: "destructive",
    })
    // In a real app, this would update the appointment status
  }

  const handleBookAppointment = () => {
    setShowBookingDialog(true)
  }

  const handleViewReport = (reportType: string) => {
    toast({
      title: "Opening Report",
      description: `Loading your ${reportType} report...`,
    })
    // In a real app, this would open the report
  }

  const handleBookFollowup = (doctorName: string) => {
    toast({
      title: "Booking Follow-up",
      description: `Scheduling follow-up appointment with ${doctorName}...`,
    })
    setShowBookingDialog(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/patient-dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">My Appointments</h1>
        <div className="ml-auto">
          <Button onClick={handleBookAppointment}>
            <Plus className="h-4 w-4 mr-2" />
            Book Appointment
          </Button>
        </div>
      </header>

      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Book New Appointment</DialogTitle>
            <DialogDescription>Choose your preferred doctor and time slot for your appointment.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="text-center text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Appointment booking system coming soon!</p>
              <p className="text-sm">Please call our helpline: +91-1800-MEDITRACK</p>
            </div>
            <Button
              className="w-full"
              onClick={() => {
                setShowBookingDialog(false)
                toast({
                  title: "Booking Request Submitted",
                  description: "Our team will contact you shortly to confirm your appointment.",
                })
              }}
            >
              Request Callback
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRescheduleDialog} onOpenChange={setShowRescheduleDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
            <DialogDescription>Select a new date and time for your appointment.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="text-center text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Online rescheduling coming soon!</p>
              <p className="text-sm">Please call our helpline to reschedule: +91-1800-MEDITRACK</p>
            </div>
            <Button
              className="w-full"
              onClick={() => {
                setShowRescheduleDialog(false)
                toast({
                  title: "Reschedule Request Submitted",
                  description: "Our team will contact you with available time slots.",
                })
              }}
            >
              Request Reschedule
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <main className="container mx-auto p-6 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search appointments by doctor, hospital, or date..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Tabs defaultValue="upcoming" className="space-y-4">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past Appointments</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {/* Next Appointment - Highlighted */}
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Next Appointment</CardTitle>
                    <CardDescription>Cardiology Consultation</CardDescription>
                  </div>
                  <Badge className="bg-green-600">Confirmed</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>RS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">Dr. Rajesh Sharma</h3>
                    <p className="text-sm text-muted-foreground">Cardiologist, MD</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-green-600" />
                    <span>May 15, 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-600" />
                    <span>10:30 AM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span>AIIMS New Delhi</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleCallDoctor("Dr. Rajesh Sharma")}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call Doctor
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleReschedule("apt-1")}>
                    Reschedule
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleCancel("apt-1", "Dr. Rajesh Sharma")}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Other Upcoming Appointments */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Diabetes Follow-up</CardTitle>
                    <CardDescription>Endocrinology Consultation</CardDescription>
                  </div>
                  <Badge variant="outline">Scheduled</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>PG</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">Dr. Priya Gupta</h3>
                    <p className="text-sm text-muted-foreground">Endocrinologist, MD</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>May 22, 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>2:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Apollo Hospital</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleReschedule("apt-2")}>
                    Reschedule
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleCancel("apt-2", "Dr. Priya Gupta")}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Regular Health Checkup</CardTitle>
                    <CardDescription>General Medicine</CardDescription>
                  </div>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>RS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">Dr. Rajesh Sharma</h3>
                    <p className="text-sm text-muted-foreground">General Physician, MD</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>March 10, 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>11:00 AM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>AIIMS New Delhi</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleViewReport("Health Checkup")}>
                    View Report
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleBookFollowup("Dr. Rajesh Sharma")}>
                    Book Follow-up
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Hypertension Follow-up</CardTitle>
                    <CardDescription>Cardiology Consultation</CardDescription>
                  </div>
                  <Badge variant="secondary">Completed</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>PG</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">Dr. Priya Gupta</h3>
                    <p className="text-sm text-muted-foreground">Cardiologist, MD</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>January 15, 2025</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>3:30 PM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Apollo Hospital</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleViewReport("Cardiology Report")}>
                    View Report
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleBookFollowup("Dr. Priya Gupta")}>
                    Book Follow-up
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cancelled" className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No cancelled appointments found.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
