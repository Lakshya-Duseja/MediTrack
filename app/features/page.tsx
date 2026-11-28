import Link from "next/link"
import {
  Home,
  Shield,
  UserRound,
  Clock,
  Database,
  Fingerprint,
  Globe,
  ClipboardCheck,
  AlertTriangle,
  Smartphone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function FeaturesPage() {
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
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/about">
            About
          </Link>
          <Link className="text-sm font-medium text-green-600 hover:underline underline-offset-4" href="/features">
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
            <div className="space-y-4 md:space-y-8">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Comprehensive Features</h1>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  MEDITRACK offers a suite of powerful features designed to transform healthcare delivery across India.
                  Explore what makes our platform essential for medical professionals.
                </p>
              </div>

              <Tabs defaultValue="core" className="w-full">
                <TabsList className="grid w-full max-w-md grid-cols-3 mx-auto mb-8">
                  <TabsTrigger value="core">Core Features</TabsTrigger>
                  <TabsTrigger value="security">Security</TabsTrigger>
                  <TabsTrigger value="access">Accessibility</TabsTrigger>
                </TabsList>
                <TabsContent value="core" className="mt-6">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Database className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Unified Records</CardTitle>
                          <CardDescription>Centralized patient information</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Access complete patient history including past diagnoses, treatments, hospitalizations, and
                          procedures from any healthcare facility in the network.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <AlertTriangle className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Allergy & Alert System</CardTitle>
                          <CardDescription>Critical safety information</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Prominent display of allergies, drug interactions, and medical alerts to prevent adverse
                          events and ensure patient safety during treatment.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <ClipboardCheck className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Medical History</CardTitle>
                          <CardDescription>Comprehensive patient background</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Structured layout of chronic conditions, past surgeries, immunizations, family medical
                          history, and other critical health information.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Clock className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Emergency Access</CardTitle>
                          <CardDescription>Rapid information retrieval</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Special emergency protocols allowing immediate access to critical patient information in
                          urgent situations when every second counts.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Fingerprint className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Aadhaar Integration</CardTitle>
                          <CardDescription>Secure identity verification</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Patient identification through Aadhaar ensures accurate matching of records and prevents
                          mix-ups, with biometric options for emergency situations.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Globe className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Nationwide Network</CardTitle>
                          <CardDescription>Cross-facility compatibility</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Access patient records from any participating healthcare facility across India, regardless of
                          where the patient was previously treated.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                <TabsContent value="security" className="mt-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Shield className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Advanced Encryption</CardTitle>
                          <CardDescription>Data protection</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          End-to-end encryption ensures patient data remains secure during transmission and storage. All
                          information is protected using industry-leading security protocols that comply with global
                          healthcare standards.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <UserRound className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Role-Based Access</CardTitle>
                          <CardDescription>Controlled permissions</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Different levels of access based on medical role and specialization. Doctors, nurses, and
                          administrators see only the information relevant to their responsibilities.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="md:col-span-2">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Clock className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Comprehensive Audit Trails</CardTitle>
                          <CardDescription>Accountability and transparency</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Every access to patient records is logged with details including who accessed the information,
                          when it was accessed, what specific data was viewed, and the purpose of access. These audit
                          trails ensure accountability and help prevent unauthorized access.
                        </p>
                        <p className="text-sm text-gray-500 mt-4">
                          Our system includes automated alerts for unusual access patterns and provides regular access
                          reports to data protection officers at healthcare facilities.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                <TabsContent value="access" className="mt-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Smartphone className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Mobile Access</CardTitle>
                          <CardDescription>On-the-go information</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Access patient records from any device with our responsive web platform and dedicated mobile
                          application. Critical information is available to authorized medical professionals wherever
                          they are.
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center gap-4">
                        <Database className="h-8 w-8 text-green-600" />
                        <div>
                          <CardTitle>Offline Capabilities</CardTitle>
                          <CardDescription>Connectivity solutions</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500">
                          Our system includes offline access capabilities for areas with limited connectivity, with
                          secure synchronization when connection is restored. This ensures rural and remote healthcare
                          facilities are not left behind.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle>Accessibility Features</CardTitle>
                        <CardDescription>Designed for all medical professionals</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div className="space-y-2">
                            <h4 className="font-medium">Multi-language Support</h4>
                            <p className="text-sm text-gray-500">
                              Interface available in 12 Indian languages including Hindi, Bengali, Tamil, Telugu,
                              Marathi, and more.
                            </p>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium">Adaptive Interface</h4>
                            <p className="text-sm text-gray-500">
                              Support for screen readers, high-contrast modes, and keyboard navigation for users with
                              disabilities.
                            </p>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium">Training Resources</h4>
                            <p className="text-sm text-gray-500">
                              Comprehensive video tutorials, documentation, and support in multiple languages for
                              healthcare staff.
                            </p>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium">Low-Resource Settings</h4>
                            <p className="text-sm text-gray-500">
                              Optimized for use in facilities with limited technical infrastructure or bandwidth
                              constraints.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Case Studies</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Real examples of how MEDITRACK has transformed healthcare delivery across India.
                </p>
              </div>
            </div>

            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Emergency Care Success</CardTitle>
                  <CardDescription>AIIMS Delhi & Rural Hospital in Bihar</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">
                    When a patient traveling from Delhi to Bihar experienced a medical emergency, doctors at a rural
                    hospital were able to instantly access his complete medical history from AIIMS Delhi, including his
                    recent heart surgery details, current medications, and allergies. This information was critical in
                    making the right treatment decisions, potentially saving his life.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Coordinated Care Improvement</CardTitle>
                  <CardDescription>Multiple Specialists in Mumbai</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">
                    A patient with multiple chronic conditions used to carry folders of medical reports to various
                    specialist appointments. After her healthcare providers joined MEDITRACK, all specialists could see
                    updates from other doctors in real-time, resulting in better coordinated care, fewer duplicate
                    tests, and reduced medication conflicts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-green-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Ready to Transform Healthcare?</h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Join thousands of healthcare facilities already using MEDITRACK across India.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/register">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    Register as Healthcare Professional
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline">
                    Contact for Hospital Integration
                  </Button>
                </Link>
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
