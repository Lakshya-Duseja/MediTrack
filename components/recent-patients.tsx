"use client"

import Link from "next/link"
import { Clock } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data for recent patients
const recentPatients = [
  {
    id: "P12345",
    name: "Amit Patel",
    time: "Today, 10:30 AM",
    reason: "Follow-up: Hypertension",
    doctor: "Dr. Sharma",
  },
  {
    id: "P12350",
    name: "Meera Joshi",
    time: "Today, 9:15 AM",
    reason: "Fever, Cough",
    doctor: "Dr. Kumar",
  },
  {
    id: "P12351",
    name: "Rajiv Malhotra",
    time: "Yesterday, 4:45 PM",
    reason: "Diabetes Review",
    doctor: "Dr. Gupta",
  },
  {
    id: "P12352",
    name: "Sunita Reddy",
    time: "Yesterday, 2:30 PM",
    reason: "Pregnancy Checkup",
    doctor: "Dr. Patel",
  },
  {
    id: "P12353",
    name: "Arjun Singh",
    time: "Yesterday, 11:00 AM",
    reason: "Vaccination",
    doctor: "Dr. Sharma",
  },
]

export function RecentPatients() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recently Seen Patients</CardTitle>
        <CardDescription>Patients you've seen in the last 48 hours</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentPatients.map((patient) => (
            <div key={patient.id} className="flex items-start gap-4 rounded-lg border p-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{patient.name}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="mr-1 h-3 w-3" />
                    {patient.time}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{patient.reason}</p>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-muted-foreground">Seen by: {patient.doctor}</p>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/dashboard/patient/${patient.id}`}>View Record</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
