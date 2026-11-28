"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle, AlertCircle, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function VerificationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<"success" | "error" | "pending">("success")
  const [email, setEmail] = useState<string>("")

  useEffect(() => {
    // Get status from URL params if available
    const statusParam = searchParams.get("status")
    if (statusParam && (statusParam === "success" || statusParam === "error" || statusParam === "pending")) {
      setStatus(statusParam)
    }

    // Get email from URL params if available
    const emailParam = searchParams.get("email")
    if (emailParam) {
      setEmail(emailParam)
    } else {
      // Fallback email for demo purposes
      setEmail("doctor@hospital.org")
    }
  }, [searchParams])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <Link href="/">
              <span className="font-bold text-2xl">
                MEDI<span className="text-green-600">TRACK</span>
              </span>
            </Link>
          </div>
          {status === "success" && (
            <>
              <div className="mx-auto bg-green-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-2">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-center">Registration Successful</CardTitle>
              <CardDescription className="text-center">
                Your application has been submitted and is pending verification
              </CardDescription>
            </>
          )}
          {status === "error" && (
            <>
              <div className="mx-auto bg-red-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-2">
                <AlertCircle className="h-10 w-10 text-red-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-center">Registration Incomplete</CardTitle>
              <CardDescription className="text-center">
                There was an issue with your registration. Please review the details below.
              </CardDescription>
            </>
          )}
          {status === "pending" && (
            <>
              <div className="mx-auto bg-yellow-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-2">
                <Clock className="h-10 w-10 text-yellow-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-center">Registration Pending</CardTitle>
              <CardDescription className="text-center">
                Your registration is being processed. Additional information required.
              </CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {status === "success" && (
            <>
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle>Verification in Progress</AlertTitle>
                <AlertDescription>
                  We have sent a verification email to <span className="font-medium">{email}</span>. Please check your
                  inbox and follow the instructions to verify your email address.
                </AlertDescription>
              </Alert>
              <div className="rounded-lg border p-4">
                <h3 className="font-medium mb-2">Next Steps:</h3>
                <ol className="list-decimal ml-5 space-y-2 text-sm text-gray-600">
                  <li>Our team will verify your medical license and credentials (1-2 business days)</li>
                  <li>You will receive an email notification once verification is complete</li>
                  <li>After approval, you can log in to access the MEDITRACK system</li>
                </ol>
              </div>
            </>
          )}
          {status === "error" && (
            <>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Registration Error</AlertTitle>
                <AlertDescription>
                  We couldn't complete your registration due to missing or invalid information.
                </AlertDescription>
              </Alert>
              <div className="rounded-lg border p-4">
                <h3 className="font-medium mb-2">Issues to Resolve:</h3>
                <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
                  <li>Medical license number could not be verified</li>
                  <li>Hospital/Institution information is incomplete</li>
                  <li>Please ensure all required fields are completed</li>
                </ul>
              </div>
            </>
          )}
          {status === "pending" && (
            <>
              <Alert className="bg-yellow-50 border-yellow-200">
                <Clock className="h-4 w-4 text-yellow-600" />
                <AlertTitle>Additional Information Required</AlertTitle>
                <AlertDescription>
                  We need additional documentation to complete your registration process.
                </AlertDescription>
              </Alert>
              <div className="rounded-lg border p-4">
                <h3 className="font-medium mb-2">Required Documents:</h3>
                <ul className="list-disc ml-5 space-y-2 text-sm text-gray-600">
                  <li>Copy of your medical license (PDF or image format)</li>
                  <li>Letter of employment from your hospital/institution</li>
                  <li>Government-issued ID proof</li>
                </ul>
                <p className="text-sm text-gray-600 mt-3">
                  Please email these documents to <span className="font-medium">verification@meditrack.in</span>
                </p>
              </div>
            </>
          )}
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          {status === "success" && (
            <Button onClick={() => router.push("/")} className="w-full bg-green-600 hover:bg-green-700">
              Return to Homepage
            </Button>
          )}
          {status === "error" && (
            <Button onClick={() => router.push("/register")} className="w-full bg-green-600 hover:bg-green-700">
              Try Again
            </Button>
          )}
          {status === "pending" && (
            <Button onClick={() => router.push("/contact")} className="w-full bg-green-600 hover:bg-green-700">
              Contact Support
            </Button>
          )}
          <div className="text-center text-sm">
            Have questions?{" "}
            <Link href="/contact" className="text-green-600 hover:text-green-500 font-medium">
              Contact our support team
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
