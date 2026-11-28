"use client"

import { useState } from "react"
import { Fingerprint, Search, UserPlus, CheckCircle, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function EmergencyAccess() {
  const [isSearching, setIsSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<null | "found" | "not-found">(null)
  const [fingerprintStatus, setFingerprintStatus] = useState<null | "registering" | "registered">(null)
  const [scanningStatus, setScanningStatus] = useState<null | "scanning" | "success" | "failed">(null)

  const handleSearch = () => {
    setIsSearching(true)
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false)
      setSearchResult("found")
    }, 2000)
  }

  const handleReset = () => {
    setSearchResult(null)
  }

  const handleFingerprintRegistration = () => {
    setFingerprintStatus("registering")
    // Simulate fingerprint registration process
    setTimeout(() => {
      setFingerprintStatus("registered")
    }, 3000)
  }

  const handleFingerprintReset = () => {
    setFingerprintStatus(null)
  }

  const handleFingerprintScan = () => {
    setScanningStatus("scanning")
    // Simulate fingerprint scanning process
    setTimeout(() => {
      // Randomly succeed or fail for demo purposes
      const success = Math.random() > 0.3 // 70% success rate
      setScanningStatus(success ? "success" : "failed")

      if (success) {
        // Auto-reset after showing success
        setTimeout(() => {
          setScanningStatus(null)
        }, 3000)
      }
    }, 2500)
  }

  const handleScanReset = () => {
    setScanningStatus(null)
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Emergency Patient Access</CardTitle>
        <CardDescription>
          Access patient records in emergency situations using Aadhaar ID or fingerprint registration
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="aadhaar">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="aadhaar">Aadhaar ID</TabsTrigger>
            <TabsTrigger value="biometric">Fingerprint</TabsTrigger>
          </TabsList>
          <TabsContent value="aadhaar" className="space-y-4 pt-4">
            {!searchResult ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="aadhaar">Aadhaar Number</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="aadhaar" placeholder="XXXX-XXXX-XXXX" className="pl-10" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Enter the patient's 12-digit Aadhaar number to access their emergency medical information.
                  </p>
                </div>
                <Button
                  onClick={handleSearch}
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={isSearching}
                >
                  {isSearching ? "Searching..." : "Search Patient Records"}
                </Button>
              </div>
            ) : searchResult === "found" ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                  <h3 className="font-medium text-green-800 mb-2">Patient Found</h3>
                  <p className="text-green-700 text-sm">
                    Patient records have been located. You now have emergency access to critical medical information.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Name</Label>
                      <p className="font-medium">Amit Patel</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Age/Gender</Label>
                      <p className="font-medium">42 / Male</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Blood Group</Label>
                    <p className="font-medium">O+ (Positive)</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Allergies</Label>
                    <p className="font-medium">Penicillin, Shellfish</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Medical Conditions</Label>
                    <p className="font-medium">Hypertension, Type 2 Diabetes</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Current Medications</Label>
                    <p className="font-medium">Metformin 500mg (twice daily), Lisinopril 10mg (once daily)</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Emergency Contact</Label>
                    <p className="font-medium">Priya Patel (Wife): +91 98765 43211</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleReset} className="flex-1 bg-transparent">
                    New Search
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">View Full Record</Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                  <h3 className="font-medium text-red-800 mb-2">Patient Not Found</h3>
                  <p className="text-red-700 text-sm">
                    No patient records were found with the provided Aadhaar number. Please verify the number and try
                    again.
                  </p>
                </div>
                <Button variant="outline" onClick={handleReset} className="w-full bg-transparent">
                  Try Again
                </Button>
              </div>
            )}
          </TabsContent>
          <TabsContent value="biometric" className="space-y-4 pt-4">
            {!fingerprintStatus ? (
              <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                  <Fingerprint className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-lg">Fingerprint Registration</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Register your fingerprint to quickly access patient records in emergency situations. This provides
                  secure and fast authentication.
                </p>
                <Button onClick={handleFingerprintRegistration} className="mt-2 bg-green-600 hover:bg-green-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Register Fingerprint
                </Button>
              </div>
            ) : fingerprintStatus === "registering" ? (
              <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center animate-pulse">
                  <Fingerprint className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="font-medium text-lg">Registering Fingerprint...</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Please place your finger on the scanner and hold steady. The system is capturing your fingerprint
                  data.
                </p>
                <div className="w-full max-w-xs bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: "60%" }}></div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {!scanningStatus ? (
                  <>
                    <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                      <h3 className="font-medium text-green-800 mb-2">Fingerprint Registered Successfully</h3>
                      <p className="text-green-700 text-sm">
                        Your fingerprint has been registered and linked to your healthcare professional account. You can
                        now use it for emergency access.
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 space-y-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                        <Fingerprint className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Place your registered finger on the scanner to access emergency patient records
                      </p>
                      <Button onClick={handleFingerprintScan} className="bg-green-600 hover:bg-green-700">
                        Scan Fingerprint for Access
                      </Button>
                    </div>
                    <Button variant="outline" onClick={handleFingerprintReset} className="w-full bg-transparent">
                      Register New Fingerprint
                    </Button>
                  </>
                ) : scanningStatus === "scanning" ? (
                  <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                    <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                      <Fingerprint className="h-12 w-12 text-blue-600 animate-pulse" />
                    </div>
                    <h3 className="font-medium text-lg">Scanning Fingerprint...</h3>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Keep your finger steady on the scanner. Authentication in progress.
                    </p>
                    <div className="w-full max-w-xs bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full animate-pulse transition-all duration-1000"
                        style={{ width: "80%" }}
                      ></div>
                    </div>
                  </div>
                ) : scanningStatus === "success" ? (
                  <div className="space-y-4">
                    <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <h3 className="font-medium text-green-800">Access Granted</h3>
                      </div>
                      <p className="text-green-700 text-sm">
                        Fingerprint verified successfully. You now have emergency access to patient records.
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 space-y-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-sm font-medium">Emergency Access Activated</p>
                      <p className="text-xs text-muted-foreground">
                        You can now search and access patient records for emergency care
                      </p>
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700">Access Patient Database</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <h3 className="font-medium text-red-800">Access Denied</h3>
                      </div>
                      <p className="text-red-700 text-sm">
                        Fingerprint verification failed. Please ensure your finger is clean and properly positioned on
                        the scanner.
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 space-y-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                        <AlertCircle className="h-8 w-8 text-red-600" />
                      </div>
                      <p className="text-sm font-medium">Verification Failed</p>
                      <p className="text-xs text-muted-foreground">Clean your finger and scanner, then try again</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleScanReset} className="flex-1 bg-transparent">
                        Try Again
                      </Button>
                      <Button onClick={handleFingerprintScan} className="flex-1 bg-blue-600 hover:bg-blue-700">
                        Retry Scan
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col text-xs text-muted-foreground border-t pt-4">
        <p>
          Emergency access is logged and audited. All access to patient records in emergency mode is recorded for
          compliance purposes.
        </p>
      </CardFooter>
    </Card>
  )
}
