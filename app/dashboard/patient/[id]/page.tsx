"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, FileText, Phone, Plus } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MedicalHistory } from "@/components/medical-history"
import { PatientAllergies } from "@/components/patient-allergies"
import { PatientMedications } from "@/components/patient-medications"
import { PatientVitals } from "@/components/patient-vitals"

export default function PatientPage({ params }: { params: { id: string } }) {
  // In a real app, we would fetch patient data based on the ID
  const patientId = params.id

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <ArrowLeft className="h-5 w-5" />
          <span className="font-bold">Back to Dashboard</span>
        </Link>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl">AP</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">Amit Patel</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Patient ID: {patientId}</span>
                <span>•</span>
                <span>42 years old</span>
                <span>•</span>
                <Badge>Blood Group: O+</Badge>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="gap-1">
              <Phone className="h-4 w-4" />
              <span>Contact</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <Calendar className="h-4 w-4" />
              <span>Schedule</span>
            </Button>
            <Button size="sm" className="gap-1 bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4" />
              <span>Add Record</span>
            </Button>
          </div>
        </div>
        <Separator />
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Gender</span>
                    <span>Male</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-muted-foreground">Date of Birth</span>
                    <span>15 Aug 1980</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">Aadhaar Number</span>
                  <span>XXXX-XXXX-1234</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">Contact Number</span>
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">Emergency Contact</span>
                  <span>Priya Patel (Wife)</span>
                  <span>+91 98765 43211</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">Address</span>
                  <span>123 Gandhi Road, Mumbai, Maharashtra 400001</span>
                </div>
                <Separator />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">Insurance</span>
                  <span>National Health Insurance</span>
                  <span>Policy #: NHIP-987654321</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <Tabs defaultValue="history">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="history">Medical History</TabsTrigger>
                <TabsTrigger value="medications">Medications</TabsTrigger>
                <TabsTrigger value="allergies">Allergies</TabsTrigger>
                <TabsTrigger value="vitals">Vitals</TabsTrigger>
              </TabsList>
              <TabsContent value="history" className="border-none p-0 pt-4">
                <Card>
                  <CardHeader className="flex flex-row items-center">
                    <div>
                      <CardTitle>Medical History</CardTitle>
                      <CardDescription>Complete medical history and past treatments</CardDescription>
                    </div>
                    <Button size="sm" variant="outline" className="ml-auto gap-1">
                      <FileText className="h-4 w-4" />
                      <span>Export</span>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <MedicalHistory />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="medications" className="border-none p-0 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Medications</CardTitle>
                    <CardDescription>Active prescriptions and medications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PatientMedications />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="allergies" className="border-none p-0 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Allergies & Reactions</CardTitle>
                    <CardDescription>Known allergies and adverse reactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PatientAllergies />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="vitals" className="border-none p-0 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Vital Signs</CardTitle>
                    <CardDescription>Historical vital sign measurements</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PatientVitals />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
