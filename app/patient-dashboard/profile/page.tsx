"use client"
import Link from "next/link"
import { useState, useEffect } from "react"
import { ArrowLeft, Edit, Mail, Phone, MapPin, User, Building, Shield, Clock } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth"
import { apiService } from "@/lib/api"

export default function PatientProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const { toast } = useToast()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",
    allergies: "",
    insuranceProvider: "",
    insurancePolicyNumber: "",
    insuranceGroupNumber: "",
  })

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
        dateOfBirth: user.dateOfBirth || "",
        gender: user.gender || "",
        bloodGroup: user.bloodGroup || "",
        address: user.address || "",
        emergencyContactName: user.emergencyContactName || "",
        emergencyContactPhone: user.emergencyContactPhone || "",
        emergencyContactRelationship: user.emergencyContactRelationship || "",
        allergies: user.allergies || "",
        insuranceProvider: user.insuranceProvider || "",
        insurancePolicyNumber: user.insurancePolicyNumber || "",
        insuranceGroupNumber: user.insuranceGroupNumber || "",
      })
      setLoading(false)
    }
  }, [user])

  const handleSave = async () => {
    try {
      setLoading(true)
      await apiService.updatePatient(user?.id || "", formData)

      setIsEditing(false)
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      })
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <Link href="/patient-dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">My Profile</h1>
        </header>
        <main className="container mx-auto p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/patient-dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">My Profile</h1>
      </header>

      <main className="container mx-auto p-6 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl">
                  {formData.firstName.charAt(0)}
                  {formData.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold">
                    {formData.firstName} {formData.lastName}
                  </h2>
                  <Badge variant="secondary">Patient ID: {user?.id || "N/A"}</Badge>
                </div>
                <p className="text-muted-foreground">
                  {formData.gender} • Blood Type: {formData.bloodGroup || "Not specified"}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {formData.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {formData.phone}
                  </div>
                </div>
              </div>
              <Button onClick={() => setIsEditing(!isEditing)}>
                <Edit className="h-4 w-4 mr-2" />
                {isEditing ? "Cancel Edit" : "Edit Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">First Name</Label>
                {isEditing ? (
                  <Input value={formData.firstName} onChange={(e) => handleInputChange("firstName", e.target.value)} />
                ) : (
                  <p className="text-sm">{formData.firstName}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Last Name</Label>
                {isEditing ? (
                  <Input value={formData.lastName} onChange={(e) => handleInputChange("lastName", e.target.value)} />
                ) : (
                  <p className="text-sm">{formData.lastName}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                {isEditing ? (
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  />
                ) : (
                  <p className="text-sm">{formData.dateOfBirth || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Gender</Label>
                {isEditing ? (
                  <Input value={formData.gender} onChange={(e) => handleInputChange("gender", e.target.value)} />
                ) : (
                  <p className="text-sm">{formData.gender || "Not specified"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Blood Type</Label>
                {isEditing ? (
                  <Input
                    value={formData.bloodGroup}
                    onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                  />
                ) : (
                  <p className="text-sm">{formData.bloodGroup || "Not specified"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Emergency Contact</Label>
                {isEditing ? (
                  <div className="space-y-2">
                    <Input
                      placeholder="Contact Name"
                      value={formData.emergencyContactName}
                      onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                    />
                    <Input
                      placeholder="Contact Phone"
                      value={formData.emergencyContactPhone}
                      onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                    />
                    <Input
                      placeholder="Relationship"
                      value={formData.emergencyContactRelationship}
                      onChange={(e) => handleInputChange("emergencyContactRelationship", e.target.value)}
                    />
                  </div>
                ) : (
                  <p className="text-sm">
                    {formData.emergencyContactName && formData.emergencyContactPhone
                      ? `${formData.emergencyContactName} (${formData.emergencyContactRelationship}) - ${formData.emergencyContactPhone}`
                      : "Not provided"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Email Address</Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                ) : (
                  <p className="text-sm">{formData.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Phone Number</Label>
                {isEditing ? (
                  <Input value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} />
                ) : (
                  <p className="text-sm">{formData.phone}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Address</Label>
                {isEditing ? (
                  <textarea
                    className="w-full min-h-[80px] px-3 py-2 text-sm border border-input bg-background rounded-md"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                  />
                ) : (
                  <p className="text-sm whitespace-pre-line">{formData.address || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Known Allergies</Label>
                {isEditing ? (
                  <textarea
                    className="w-full min-h-[60px] px-3 py-2 text-sm border border-input bg-background rounded-md"
                    value={formData.allergies}
                    onChange={(e) => handleInputChange("allergies", e.target.value)}
                    placeholder="List any known allergies"
                  />
                ) : (
                  <p className="text-sm">{formData.allergies || "None reported"}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Insurance Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Insurance Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Insurance Provider</Label>
                {isEditing ? (
                  <Input
                    value={formData.insuranceProvider}
                    onChange={(e) => handleInputChange("insuranceProvider", e.target.value)}
                    placeholder="Insurance company name"
                  />
                ) : (
                  <p className="text-sm">{formData.insuranceProvider || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Policy Number</Label>
                {isEditing ? (
                  <Input
                    value={formData.insurancePolicyNumber}
                    onChange={(e) => handleInputChange("insurancePolicyNumber", e.target.value)}
                    placeholder="Policy number"
                  />
                ) : (
                  <p className="text-sm">{formData.insurancePolicyNumber || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Group Number</Label>
                {isEditing ? (
                  <Input
                    value={formData.insuranceGroupNumber}
                    onChange={(e) => handleInputChange("insuranceGroupNumber", e.target.value)}
                    placeholder="Group number"
                  />
                ) : (
                  <p className="text-sm">{formData.insuranceGroupNumber || "Not provided"}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Medical Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Medical Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Primary Care Physician</label>
                <p className="text-sm">Not assigned</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Preferred Hospital</label>
                <p className="text-sm">Not specified</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Known Allergies</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {formData.allergies ? (
                    formData.allergies.split(",").map((allergy, index) => (
                      <Badge key={index} variant="destructive">
                        {allergy.trim()}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="outline">None reported</Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {isEditing && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <Button className="bg-green-600 hover:bg-green-700" onClick={handleSave} disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Account Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Account Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium">Account created</p>
                  <p className="text-xs text-muted-foreground">Welcome to MEDITRACK!</p>
                </div>
                <p className="text-xs text-muted-foreground">Recently</p>
              </div>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium">Profile setup</p>
                  <p className="text-xs text-muted-foreground">Basic information added</p>
                </div>
                <p className="text-xs text-muted-foreground">Recently</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
