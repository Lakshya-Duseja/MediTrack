"use client"

import Link from "next/link"
import { ArrowRight, Shield, UserRound, Clock, Database } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function HomePage() {
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [showRegisterDialog, setShowRegisterDialog] = useState(false)

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/" className="flex items-center gap-2 mr-8">
          <span className="font-bold text-xl">
            MEDI<span className="text-green-600">TRACK</span>
          </span>
        </Link>

        <nav className="ml-auto flex items-center gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/about">
            About
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/contact">
            Contact
          </Link>

          <div className="flex items-center gap-3 ml-4 pl-4 border-l">
            <Button variant="outline" className="bg-transparent" onClick={() => setShowLoginDialog(true)}>
              Login
            </Button>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setShowRegisterDialog(true)}>
              Register
            </Button>
          </div>
        </nav>
      </header>

      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choose Login Type</DialogTitle>
            <DialogDescription>
              Please select whether you want to login as a healthcare professional or patient.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 mt-4">
            <Link href="/login" onClick={() => setShowLoginDialog(false)}>
              <Button className="w-full bg-green-600 hover:bg-green-700">Healthcare Professional Login</Button>
            </Link>
            <Link href="/patient-login" onClick={() => setShowLoginDialog(false)}>
              <Button variant="outline" className="w-full bg-transparent">
                Patient Login
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRegisterDialog} onOpenChange={setShowRegisterDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choose Registration Type</DialogTitle>
            <DialogDescription>
              Please select whether you want to register as a healthcare professional or patient.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 mt-4">
            <Link href="/register" onClick={() => setShowRegisterDialog(false)}>
              <Button className="w-full bg-green-600 hover:bg-green-700">Healthcare Professional Registration</Button>
            </Link>
            <Link href="/patient-register" onClick={() => setShowRegisterDialog(false)}>
              <Button variant="outline" className="w-full bg-transparent">
                Patient Registration
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-green-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                    Unified Medical Records Across India
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    MEDITRACK provides secure access to patient medical history for healthcare professionals, especially
                    critical during emergencies.
                  </p>
                </div>
                <div className="flex flex-col gap-4 items-start">
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4 h-auto"
                    onClick={() => setShowRegisterDialog(true)}
                  >
                    Register Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="text-gray-600">
                    Already have an account?{" "}
                    <button
                      onClick={() => setShowLoginDialog(true)}
                      className="text-green-600 hover:text-green-700 font-medium underline underline-offset-2"
                    >
                      Login
                    </button>
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center space-y-4">
                <img
                  alt="Doctor treating a patient in a hospital"
                  className="rounded-lg object-cover shadow-lg"
                  src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=550&h=550&q=80"
                  width={550}
                  height={550}
                />
                <p className="text-center text-sm text-gray-500 max-w-md">
                  Helping doctors provide better care with instant access to complete patient medical histories
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Key Features</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  MEDITRACK provides a comprehensive solution for healthcare professionals to access patient records
                  securely.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="grid gap-6">
                <div className="flex items-start gap-4">
                  <Shield className="h-10 w-10 text-green-600" />
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Secure Access</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Only verified medical professionals can access patient records, ensuring privacy and security.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Database className="h-10 w-10 text-green-600" />
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Comprehensive Records</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Access to blood group, allergies, medical history, and other critical information for better
                      treatment decisions.
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid gap-6">
                <div className="flex items-start gap-4">
                  <Clock className="h-10 w-10 text-green-600" />
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Emergency Access</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Quick access to patient information in emergency situations using Aadhaar-based identification.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <UserRound className="h-10 w-10 text-green-600" />
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Patient Privacy</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Strict access controls and audit trails to ensure patient data is accessed appropriately.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2025 MEDITRACK. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="/privacy">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
