"use client"

import type React from "react"

import { useState } from "react"
import { Upload, CheckCircle, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { apiService } from "@/lib/api"
import { useAuth } from "@/lib/auth"

interface ExtractedPrescriptionData {
  patientName: string
  medications: Array<{
    name: string
    dosage: string
    frequency: string
  }>
  diagnosis?: string
  date: string
}

export function PrescriptionScanner() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [scanned, setScanned] = useState(false)
  const [extractedData, setExtractedData] = useState<ExtractedPrescriptionData | null>(null)
  const [selectedPatientId, setSelectedPatientId] = useState<string>("")
  const [patients, setPatients] = useState<any[]>([])
  const [file, setFile] = useState<File | null>(null)
  const { toast } = useToast()
  const { user } = useAuth()

  const handleDialogOpen = async (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen && patients.length === 0) {
      try {
        const patientsData = await apiService.getPatients()
        setPatients(patientsData)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load patients",
          variant: "destructive",
        })
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf") {
        setFile(selectedFile)
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload an image or PDF file",
          variant: "destructive",
        })
      }
    }
  }

  const handleScanPrescription = async () => {
    if (!file) {
      toast({
        title: "Error",
        description: "Please select a file to scan",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      // Simulate OCR/AI extraction from prescription image
      // In a real app, this would use an OCR service like Google Vision API or AWS Textract
      const reader = new FileReader()

      reader.onload = () => {
        // Simulate prescription data extraction
        const simulatedData: ExtractedPrescriptionData = {
          patientName: "John Smith",
          medications: [
            {
              name: "Lisinopril",
              dosage: "10mg",
              frequency: "Once daily",
            },
            {
              name: "Metformin",
              dosage: "500mg",
              frequency: "Twice daily with meals",
            },
          ],
          diagnosis: "Hypertension and Type 2 Diabetes",
          date: new Date().toISOString().split("T")[0],
        }

        setExtractedData(simulatedData)
        setScanned(true)

        toast({
          title: "Prescription scanned successfully",
          description: "Please review the extracted data below",
        })
      }

      reader.readAsDataURL(file)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to scan prescription",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToMedicalHistory = async () => {
    if (!extractedData || !selectedPatientId) {
      toast({
        title: "Error",
        description: "Please select a patient",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      // Create medical history record from prescription
      const medicalRecord = {
        date: extractedData.date,
        diagnosis: extractedData.diagnosis || "Prescription Review",
        treatment: `Medications prescribed: ${extractedData.medications.map((m) => m.name).join(", ")}`,
        notes: `Prescription scanned and added to patient records. Medications: ${extractedData.medications.map((m) => `${m.name} ${m.dosage} - ${m.frequency}`).join("; ")}`,
        doctorId: user?.id || "",
        doctorName: user ? `Dr. ${user.firstName} ${user.lastName}` : "Dr. Unknown",
      }

      // Update patient with new medical history record and medications
      const patient = patients.find((p) => p.id === selectedPatientId)
      if (patient) {
        patient.medicalHistory.push({
          id: `med-${Date.now()}`,
          patientId: selectedPatientId,
          ...medicalRecord,
        })

        // Add medications to patient
        extractedData.medications.forEach((med) => {
          patient.medications.push({
            id: `med-${Date.now()}-${Math.random()}`,
            name: med.name,
            dosage: med.dosage,
            frequency: med.frequency,
            startDate: extractedData.date,
            prescribedBy: medicalRecord.doctorName,
            notes: "Added from prescription scan",
          })
        })

        await apiService.updatePatient(selectedPatientId, patient)
      }

      toast({
        title: "Success",
        description: "Prescription data added to patient medical history",
      })

      // Reset form
      setOpen(false)
      setScanned(false)
      setExtractedData(null)
      setSelectedPatientId("")
      setFile(null)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add prescription data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleDialogOpen}>
      <DialogTrigger asChild>
        <Button className="bg-green-600 hover:bg-green-700">
          <Upload className="mr-2 h-4 w-4" />
          Scan Prescription
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Scan Prescription</DialogTitle>
          <DialogDescription>
            Upload a prescription image or PDF to quickly add medications and medical history to a patient's record
          </DialogDescription>
        </DialogHeader>

        {!scanned ? (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="patient-select">Select Patient</Label>
                <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a patient..." />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.firstName} {patient.lastName} - {patient.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="prescription-file">Upload Prescription</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Input
                    id="prescription-file"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("prescription-file")?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Click to upload
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
                  {file && <p className="text-sm font-medium mt-2 text-green-600">{file.name}</p>}
                </div>
              </div>

              <Button
                onClick={handleScanPrescription}
                disabled={!file || !selectedPatientId || loading}
                className="w-full"
              >
                {loading ? "Scanning..." : "Scan Prescription"}
              </Button>
            </div>
          </div>
        ) : extractedData ? (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Prescription scanned successfully</span>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Extracted Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Date</Label>
                  <p className="font-medium">{extractedData.date}</p>
                </div>

                {extractedData.diagnosis && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Diagnosis</Label>
                    <p className="font-medium">{extractedData.diagnosis}</p>
                  </div>
                )}

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">Medications</Label>
                  <div className="space-y-2">
                    {extractedData.medications.map((med, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-2 bg-muted rounded">
                        <FileText className="h-4 w-4 mt-0.5 text-green-600 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">{med.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {med.dosage} - {med.frequency}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setScanned(false)
                  setExtractedData(null)
                  setFile(null)
                }}
                className="flex-1"
              >
                Scan Again
              </Button>
              <Button
                onClick={handleAddToMedicalHistory}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {loading ? "Adding..." : "Add to Medical History"}
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
