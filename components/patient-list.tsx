"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp, MoreHorizontal } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { apiService } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import type { Patient } from "@/lib/mock-database"

export function PatientList() {
  const [sortField, setSortField] = useState("firstName")
  const [sortDirection, setSortDirection] = useState("asc")
  const [searchTerm, setSearchTerm] = useState("")
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const loadPatients = async () => {
      try {
        setLoading(true)
        const patientsData = await apiService.getPatients()
        setPatients(patientsData)
      } catch (error) {
        console.error("Error loading patients:", error)
        toast({
          title: "Error loading patients",
          description: "Failed to load patient list. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadPatients()
  }, [toast])

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleEditRecord = (patientId: string, patientName: string) => {
    console.log("[v0] Edit patient record:", patientId)
    toast({
      title: "Feature Coming Soon",
      description: `Edit record for ${patientName} will be available soon.`,
    })
  }

  const handleAddNote = (patientId: string, patientName: string) => {
    console.log("[v0] Add note for patient:", patientId)
    toast({
      title: "Feature Coming Soon",
      description: `Add note for ${patientName} will be available soon.`,
    })
  }

  const handleScheduleAppointment = (patientId: string, patientName: string) => {
    console.log("[v0] Schedule appointment for patient:", patientId)
    toast({
      title: "Feature Coming Soon",
      description: `Schedule appointment for ${patientName} will be available soon.`,
    })
  }

  const sortedPatients = [...patients]
    .sort((a, b) => {
      let aValue: any
      let bValue: any

      switch (sortField) {
        case "firstName":
          aValue = a.firstName
          bValue = b.firstName
          break
        case "age":
          aValue = new Date().getFullYear() - new Date(a.dateOfBirth).getFullYear()
          bValue = new Date().getFullYear() - new Date(b.dateOfBirth).getFullYear()
          break
        case "lastVisit":
          aValue =
            a.medicalHistory.length > 0 ? new Date(a.medicalHistory[a.medicalHistory.length - 1].date) : new Date(0)
          bValue =
            b.medicalHistory.length > 0 ? new Date(b.medicalHistory[b.medicalHistory.length - 1].date) : new Date(0)
          break
        default:
          aValue = a.id
          bValue = b.id
      }

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })
    .filter(
      (patient) =>
        `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase()),
    )

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return null
    return sortDirection === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
  }

  const getPatientAge = (dateOfBirth: string) => {
    return new Date().getFullYear() - new Date(dateOfBirth).getFullYear()
  }

  const getLastVisit = (patient: Patient) => {
    if (patient.medicalHistory.length === 0) return "No visits"
    const lastRecord = patient.medicalHistory[patient.medicalHistory.length - 1]
    return new Date(lastRecord.date).toLocaleDateString()
  }

  const getLatestCondition = (patient: Patient) => {
    if (patient.medicalHistory.length === 0) return "No records"
    return patient.medicalHistory[patient.medicalHistory.length - 1].diagnosis
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Patient Records</CardTitle>
          <CardDescription>Loading patient data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle>Patient Records</CardTitle>
            <CardDescription>View and manage patient medical records ({patients.length} patients)</CardDescription>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <Input
              placeholder="Search patients..."
              className="max-w-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline">Filter</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] cursor-pointer" onClick={() => handleSort("id")}>
                <div className="flex items-center gap-1">
                  ID <SortIcon field="id" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("firstName")}>
                <div className="flex items-center gap-1">
                  Patient <SortIcon field="firstName" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("age")}>
                <div className="flex items-center gap-1">
                  Age <SortIcon field="age" />
                </div>
              </TableHead>
              <TableHead>Contact</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("lastVisit")}>
                <div className="flex items-center gap-1">
                  Last Visit <SortIcon field="lastVisit" />
                </div>
              </TableHead>
              <TableHead>Latest Condition</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedPatients.length > 0 ? (
              sortedPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {patient.firstName[0]}
                          {patient.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">
                          {patient.firstName} {patient.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">{patient.gender}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getPatientAge(patient.dateOfBirth)}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{patient.phone}</div>
                      <div className="text-muted-foreground">{patient.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getLastVisit(patient)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {getLatestCondition(patient)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/patient/${patient.id}`}>View Patient Details</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleEditRecord(patient.id, `${patient.firstName} ${patient.lastName}`)}
                        >
                          Edit Record
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleAddNote(patient.id, `${patient.firstName} ${patient.lastName}`)}
                        >
                          Add Note
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            handleScheduleAppointment(patient.id, `${patient.firstName} ${patient.lastName}`)
                          }
                        >
                          Schedule Appointment
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  {searchTerm ? "No patients found matching your search." : "No patients registered yet."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
