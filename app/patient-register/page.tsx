"use client"

import { Textarea } from "@/components/ui/textarea"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Calendar, LockKeyhole, Mail, Phone, User, MapPin, Fingerprint, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useAuth } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

export default function PatientRegisterPage() {
  const router = useRouter()
  const { register, loginWithFingerprint, loading } = useAuth()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "male" as "male" | "female" | "other",
    address: "",
    bloodGroup: "",
    allergies: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",
    insuranceProvider: "",
    insurancePolicyNumber: "",
    insuranceGroupNumber: "",
    username: "",
    password: "",
  })

  const [fingerprintStatus, setFingerprintStatus] = useState<null | "registering" | "registered">(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const patientData = {
        ...formData,
        userType: "patient" as const,
        medicalHistory: [],
        medications: [],
        vitals: {
          bloodPressure: "120/80",
          heartRate: 72,
          temperature: 98.6,
          weight: 70,
          height: 170,
        },
      }

      const result = await register(patientData)

      if (result) {
        toast({
          title: "Registration successful",
          description: `Welcome to MEDITRACK, ${result.firstName}!`,
        })
        router.push("/patient-dashboard")
      } else {
        toast({
          title: "Registration failed",
          description: "Unable to create account. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Registration error",
        description: "An error occurred during registration. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleFingerprintRegistration = async () => {
    setFingerprintStatus("registering")

    try {
      await new Promise((resolve) => setTimeout(resolve, 3000))

      const fingerprintPatientData = {
        firstName: "John",
        lastName: "Doe",
        email: `patient${Date.now()}@meditrack.com`,
        phone: "+1 (555) 000-0000",
        dateOfBirth: "1990-01-01",
        gender: "male" as const,
        address: "123 Main St, City, State",
        bloodGroup: "O+",
        allergies: "",
        emergencyContactName: "Emergency Contact",
        emergencyContactPhone: "+1 (555) 111-1111",
        emergencyContactRelationship: "Family",
        userType: "patient" as const,
        medicalHistory: [],
        medications: [],
        vitals: {
          bloodPressure: "120/80",
          heartRate: 72,
          temperature: 98.6,
          weight: 70,
          height: 170,
        },
      }

      const result = await register(fingerprintPatientData)

      if (result) {
        setFingerprintStatus("registered")
        toast({
          title: "Fingerprint registration successful",
          description: `Welcome to MEDITRACK, ${result.firstName}!`,
        })
        setTimeout(() => {
          router.push("/patient-dashboard")
        }, 2000)
      } else {
        setFingerprintStatus(null)
        toast({
          title: "Fingerprint registration failed",
          description: "Unable to register fingerprint. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      setFingerprintStatus(null)
      toast({
        title: "Fingerprint error",
        description: "An error occurred during fingerprint registration.",
        variant: "destructive",
      })
    }
  }

  const handleFingerprintReset = () => {
    setFingerprintStatus(null)
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white">
        <Link className="flex items-center justify-center" href="/">
          <span className="font-bold text-xl">
            MEDI<span className="text-green-600">TRACK</span>
          </span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/about">
            About
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/contact">
            Contact
          </Link>
          <Link href="/login">
            <Button variant="outline" size="sm">
              Login
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold">Patient Registration</h1>
            <p className="text-gray-500 mt-2">Create your MEDITRACK patient account to access your medical records</p>
          </div>

          <Tabs defaultValue="manual" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="manual">Manual Registration</TabsTrigger>
              <TabsTrigger value="fingerprint">Register with Fingerprint</TabsTrigger>
            </TabsList>

            <TabsContent value="manual" className="mt-0">
              <form onSubmit={handleSubmit}>
                <Card>
                  <CardHeader>
                    <CardTitle>Complete Registration Form</CardTitle>
                    <CardDescription>Fill in all your details to create your MEDITRACK patient account</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Personal Information Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Information</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="first-name">First Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="first-name"
                              placeholder="Enter first name"
                              className="pl-10"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange("firstName", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="last-name">Last Name</Label>
                          <Input
                            id="last-name"
                            placeholder="Enter last name"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="dob">Date of Birth</Label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="dob"
                              type="date"
                              className="pl-10"
                              value={formData.dateOfBirth}
                              onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gender">Gender</Label>
                          <RadioGroup
                            value={formData.gender}
                            onValueChange={(value) => handleInputChange("gender", value)}
                            className="flex gap-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="male" id="male" />
                              <Label htmlFor="male">Male</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="female" id="female" />
                              <Label htmlFor="female">Female</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="other" id="other" />
                              <Label htmlFor="other">Other</Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="phone"
                              placeholder="+91 XXXXX XXXXX"
                              className="pl-10"
                              value={formData.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="your.email@example.com"
                              className="pl-10"
                              value={formData.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Textarea
                            id="address"
                            placeholder="Enter your full address"
                            className="pl-10 min-h-[80px]"
                            value={formData.address}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Medical Information Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Medical Information</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="blood-group">Blood Group</Label>
                          <Select
                            value={formData.bloodGroup}
                            onValueChange={(value) => handleInputChange("bloodGroup", value)}
                          >
                            <SelectTrigger id="blood-group">
                              <SelectValue placeholder="Select blood group" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="A+">A+</SelectItem>
                              <SelectItem value="A-">A-</SelectItem>
                              <SelectItem value="B+">B+</SelectItem>
                              <SelectItem value="B-">B-</SelectItem>
                              <SelectItem value="AB+">AB+</SelectItem>
                              <SelectItem value="AB-">AB-</SelectItem>
                              <SelectItem value="O+">O+</SelectItem>
                              <SelectItem value="O-">O-</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="emergency-contact">Emergency Contact Name</Label>
                          <Input
                            id="emergency-contact"
                            placeholder="Emergency contact name"
                            value={formData.emergencyContactName}
                            onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="emergency-phone">Emergency Contact Phone</Label>
                          <Input
                            id="emergency-phone"
                            placeholder="Emergency contact phone"
                            value={formData.emergencyContactPhone}
                            onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="emergency-relationship">Relationship</Label>
                          <Input
                            id="emergency-relationship"
                            placeholder="Relationship to emergency contact"
                            value={formData.emergencyContactRelationship}
                            onChange={(e) => handleInputChange("emergencyContactRelationship", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="allergies">Allergies (if any)</Label>
                        <Textarea
                          id="allergies"
                          placeholder="List your allergies"
                          className="min-h-[60px]"
                          value={formData.allergies}
                          onChange={(e) => handleInputChange("allergies", e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Account Setup Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Account Setup</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="username">Username</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="username"
                              placeholder="Choose a username"
                              className="pl-10"
                              value={formData.username}
                              onChange={(e) => handleInputChange("username", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="password">Password</Label>
                          <div className="relative">
                            <LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="password"
                              type="password"
                              className="pl-10"
                              value={formData.password}
                              onChange={(e) => handleInputChange("password", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-2">
                        <Checkbox id="terms" required />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor="terms" className="text-sm font-medium">
                            I agree to the terms and conditions
                          </Label>
                          <p className="text-xs text-gray-500">
                            By creating an account, you agree to our{" "}
                            <Link href="/terms" className="text-green-600 hover:underline">
                              Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link href="/privacy" className="text-green-600 hover:underline">
                              Privacy Policy
                            </Link>
                            .
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col space-y-4">
                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={loading}>
                      {loading ? "Registering..." : "Complete Registration"}
                    </Button>
                    <div className="text-center text-sm">
                      Already have an account?{" "}
                      <Link href="/patient-login" className="text-green-600 hover:text-green-500 font-medium">
                        Sign in
                      </Link>
                    </div>
                  </CardFooter>
                </Card>
              </form>
            </TabsContent>

            <TabsContent value="fingerprint" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Register with Fingerprint</CardTitle>
                  <CardDescription>
                    Quick and secure registration using your fingerprint. Perfect for returning patients or those who
                    prefer biometric authentication.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                      <Fingerprint className="h-12 w-12 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">Secure Fingerprint Registration</h3>
                      <p className="text-gray-600 mt-2">
                        Register your fingerprint to create an instant, secure account. Your biometric data is encrypted
                        and stored safely.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 p-6 bg-green-50 border border-green-200 rounded-lg">
                    {!fingerprintStatus ? (
                      <div className="text-center space-y-4">
                        <h4 className="font-medium text-green-800">Ready to Register</h4>
                        <p className="text-sm text-green-700">
                          Place your finger on the scanner when you're ready to begin registration
                        </p>
                        <Button
                          type="button"
                          onClick={handleFingerprintRegistration}
                          className="w-full bg-green-600 hover:bg-green-700"
                          disabled={loading}
                        >
                          <Fingerprint className="h-4 w-4 mr-2" />
                          {loading ? "Processing..." : "Start Fingerprint Registration"}
                        </Button>
                      </div>
                    ) : fingerprintStatus === "registering" ? (
                      <div className="flex flex-col items-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                          <Fingerprint className="h-8 w-8 text-green-600 animate-pulse" />
                        </div>
                        <div className="text-center">
                          <h4 className="font-medium text-green-800">Registering Fingerprint</h4>
                          <p className="text-sm text-green-700">Please keep your finger steady on the scanner...</p>
                        </div>
                        <div className="w-full bg-green-200 rounded-full h-3">
                          <div className="bg-green-600 h-3 rounded-full animate-pulse" style={{ width: "75%" }}></div>
                        </div>
                        <p className="text-xs text-green-600">Processing biometric data...</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="text-center">
                          <h4 className="font-medium text-green-800">Registration Successful!</h4>
                          <p className="text-sm text-green-700">
                            Your fingerprint has been registered. Redirecting to your dashboard...
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handleFingerprintReset}
                            className="border-green-300 text-green-700 hover:bg-green-100 bg-transparent"
                          >
                            Register Different Fingerprint
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-600 text-xs font-bold">i</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-blue-800 mb-1">How it works</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Your fingerprint creates a unique digital signature</li>
                          <li>• Basic account information is auto-generated</li>
                          <li>• You can update your profile details anytime after registration</li>
                          <li>• Future logins will be instant with your fingerprint</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <div className="text-center text-sm w-full">
                    Prefer manual registration?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        const manualTab = document.querySelector(
                          '[data-state="inactive"][value="manual"]',
                        ) as HTMLElement
                        manualTab?.click()
                      }}
                      className="text-green-600 hover:text-green-500 font-medium underline"
                    >
                      Fill out the form instead
                    </button>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <footer className="py-6 px-4 md:px-6 border-t">
        <div className="container mx-auto">
          <p className="text-xs text-gray-500">© 2025 MEDITRACK. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
