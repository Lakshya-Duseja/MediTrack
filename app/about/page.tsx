import Link from "next/link"
import { Home, Award, LucideHospital as BuildingHospital, HeartPulse, Users } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link className="flex items-center justify-center" href="/">
          <span className="font-bold text-xl">
            MEDI<span className="text-green-600">TRACK</span>
          </span>
        </Link>
        <nav className="ml-auto flex items-center gap-6">
          <Link href="/" className="flex items-center gap-1 text-sm font-medium hover:underline underline-offset-4">
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link className="text-sm font-medium text-green-600 hover:underline underline-offset-4" href="/about">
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
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-green-50">
          <div className="container px-4 md:px-6">
            <div className="space-y-6 md:space-y-10">
              <div className="space-y-3">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Mission</h1>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  MEDITRACK was founded with a simple yet powerful vision: to create a unified medical records system
                  that serves all of India.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 md:gap-12">
                <div className="space-y-4">
                  <img
                    alt="Doctors discussing patient records"
                    className="rounded-lg object-cover shadow-lg aspect-video"
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
                    width={600}
                    height={400}
                  />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">Why MEDITRACK Exists</h2>
                  <p className="text-gray-500">
                    In a country as vast and diverse as India, medical information is often fragmented and inaccessible
                    when needed most. A patient visiting a new hospital in an emergency situation might be unable to
                    communicate their medical history, allergies, or current medications, putting them at risk.
                  </p>
                  <p className="text-gray-500">
                    MEDITRACK bridges this gap by providing healthcare professionals immediate access to verified
                    patient records, regardless of where in India the patient has previously received care. This
                    continuity of information saves lives, reduces medical errors, and improves healthcare outcomes
                    across the country.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">How MEDITRACK Works</h2>
              <p className="max-w-[85%] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform connects hospitals, clinics, and medical professionals across India using secure digital
                technology.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 text-center">
                <BuildingHospital className="h-12 w-12 text-green-600" />
                <h3 className="text-xl font-bold">Multiple Facility Integration</h3>
                <p className="text-gray-500">
                  MEDITRACK seamlessly integrates medical records from thousands of healthcare facilities across India.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 text-center">
                <HeartPulse className="h-12 w-12 text-green-600" />
                <h3 className="text-xl font-bold">Emergency Focus</h3>
                <p className="text-gray-500">
                  Our system prioritizes emergency access, allowing doctors to quickly retrieve critical information
                  when seconds count.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 text-center">
                <Users className="h-12 w-12 text-green-600" />
                <h3 className="text-xl font-bold">National Coverage</h3>
                <p className="text-gray-500">
                  From metropolitan hospitals to rural health centers, MEDITRACK is designed to serve all of India's
                  healthcare ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-green-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter mb-6 sm:text-4xl">Our Commitment to India</h2>
                <div className="space-y-4">
                  <p className="text-gray-500">
                    MEDITRACK is committed to supporting the National Digital Health Mission (NDHM) and other government
                    initiatives to improve healthcare access and delivery across India.
                  </p>
                  <p className="text-gray-500">
                    We actively partner with both public and private healthcare providers to ensure comprehensive
                    coverage, with a particular focus on bringing advanced medical record technology to underserved
                    regions.
                  </p>
                  <p className="text-gray-500">
                    Our system is built with the unique challenges of India's healthcare landscape in mind, including
                    support for multiple languages, integration with Aadhaar for identification, and offline
                    capabilities for areas with limited connectivity.
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-4">
                  <Award className="h-10 w-10 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold">Data Security First</h3>
                    <p className="text-gray-500">
                      MEDITRACK employs state-of-the-art encryption and security protocols to ensure patient data
                      remains private and protected.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <BuildingHospital className="h-10 w-10 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold">Made for Indian Healthcare</h3>
                    <p className="text-gray-500">
                      Unlike imported solutions, MEDITRACK is built specifically for India's unique healthcare ecosystem
                      and challenges.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Users className="h-10 w-10 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold">Connecting the Nation</h3>
                    <p className="text-gray-500">
                      Our vision is to connect every healthcare provider in India, creating a truly nationwide medical
                      records system.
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
