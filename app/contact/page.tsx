"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Home, Mail, Phone, MapPin, Send, Building, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1500)
  }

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
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/features">
            Features
          </Link>
          <Link className="text-sm font-medium text-green-600 hover:underline underline-offset-4" href="/contact">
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
            <div className="space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Contact MEDITRACK</h1>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We're here to help with any questions about our medical records platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium">Email Us</h3>
                      <p className="text-sm text-gray-500 mt-1">For general inquiries:</p>
                      <p className="text-sm font-medium">info@meditrack.in</p>
                      <p className="text-sm text-gray-500 mt-1">For technical support:</p>
                      <p className="text-sm font-medium">support@meditrack.in</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium">Call Us</h3>
                      <p className="text-sm text-gray-500 mt-1">Toll-free (India):</p>
                      <p className="text-sm font-medium">1800-123-4567</p>
                      <p className="text-sm text-gray-500 mt-1">International:</p>
                      <p className="text-sm font-medium">+91 11 2345 6789</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Building className="h-6 w-6 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium">Headquarters</h3>
                      <address className="text-sm not-italic text-gray-500 mt-1">
                        MEDITRACK Health Technologies
                        <br />
                        12th Floor, Cyber Tower
                        <br />
                        Cybercity, Gurugram
                        <br />
                        Haryana 122002, India
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium">Regional Offices</h3>
                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <div>
                          <p className="text-sm font-medium">Mumbai</p>
                          <p className="text-sm text-gray-500">Bandra Kurla Complex</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Bangalore</p>
                          <p className="text-sm text-gray-500">Electronic City</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Chennai</p>
                          <p className="text-sm text-gray-500">Tidel Park</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Hyderabad</p>
                          <p className="text-sm text-gray-500">HITEC City</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h2 className="text-2xl font-bold mb-4">Support Hours</h2>
                  <div className="rounded-lg border p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">Technical Support</p>
                        <p className="text-sm text-gray-500">24/7, 365 days</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Customer Service</p>
                        <p className="text-sm text-gray-500">Mon-Sat, 9 AM - 6 PM IST</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Hospital Onboarding</p>
                        <p className="text-sm text-gray-500">Mon-Fri, 10 AM - 5 PM IST</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Emergency Assistance</p>
                        <p className="text-sm text-gray-500">24/7 Priority Line</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Tabs defaultValue="contact" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="contact">Contact Form</TabsTrigger>
                    <TabsTrigger value="hospital">Hospital Integration</TabsTrigger>
                  </TabsList>
                  <TabsContent value="contact" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Send us a Message</CardTitle>
                        <CardDescription>
                          Fill out the form below and our team will get back to you as soon as possible.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {!isSubmitted ? (
                          <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="first-name">First name</Label>
                                <Input id="first-name" placeholder="Enter your first name" required />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="last-name">Last name</Label>
                                <Input id="last-name" placeholder="Enter your last name" required />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" type="email" placeholder="Enter your email" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="phone">Phone number</Label>
                              <Input id="phone" type="tel" placeholder="Enter your phone number" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="subject">Subject</Label>
                              <Select>
                                <SelectTrigger id="subject">
                                  <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="general">General Inquiry</SelectItem>
                                  <SelectItem value="support">Technical Support</SelectItem>
                                  <SelectItem value="account">Account Verification</SelectItem>
                                  <SelectItem value="feedback">Feedback</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="message">Message</Label>
                              <Textarea
                                id="message"
                                placeholder="Enter your message"
                                className="min-h-[120px]"
                                required
                              />
                            </div>
                            <Button
                              type="submit"
                              className="w-full bg-green-600 hover:bg-green-700"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? "Sending..." : "Send Message"}
                              <Send className="ml-2 h-4 w-4" />
                            </Button>
                          </form>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="rounded-full bg-green-100 p-3 mb-4">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Message Sent Successfully</h3>
                            <p className="text-gray-500 mb-6 max-w-md">
                              Thank you for contacting us. Our team will review your message and get back to you within
                              24 hours.
                            </p>
                            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-2">
                              Send Another Message
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="hospital" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Hospital Integration Request</CardTitle>
                        <CardDescription>
                          Interested in integrating your hospital or clinic with MEDITRACK? Fill out this form to get
                          started.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {!isSubmitted ? (
                          <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="hospital-name">Hospital/Clinic Name</Label>
                              <Input id="hospital-name" placeholder="Enter hospital name" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="contact-person">Contact Person</Label>
                                <Input id="contact-person" placeholder="Full name" required />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="designation">Designation</Label>
                                <Input id="designation" placeholder="Your role" required />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="hospital-email">Email</Label>
                                <Input id="hospital-email" type="email" placeholder="Official email" required />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="hospital-phone">Phone</Label>
                                <Input id="hospital-phone" type="tel" placeholder="Contact number" required />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="hospital-address">Hospital Address</Label>
                              <Textarea
                                id="hospital-address"
                                placeholder="Full address"
                                className="min-h-[80px]"
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="hospital-size">Hospital Size</Label>
                              <Select>
                                <SelectTrigger id="hospital-size">
                                  <SelectValue placeholder="Select hospital size" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="small">Small (&lt; 50 beds)</SelectItem>
                                  <SelectItem value="medium">Medium (50-200 beds)</SelectItem>
                                  <SelectItem value="large">Large (200-500 beds)</SelectItem>
                                  <SelectItem value="very-large">Very Large (500+ beds)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="current-system">Current Records System</Label>
                              <Select>
                                <SelectTrigger id="current-system">
                                  <SelectValue placeholder="Select current system" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="paper">Paper-based</SelectItem>
                                  <SelectItem value="basic">Basic Digital Records</SelectItem>
                                  <SelectItem value="advanced">Advanced EMR/EHR</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="additional-info">Additional Information</Label>
                              <Textarea
                                id="additional-info"
                                placeholder="Any specific requirements or questions"
                                className="min-h-[80px]"
                              />
                            </div>
                            <Button
                              type="submit"
                              className="w-full bg-green-600 hover:bg-green-700"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? "Submitting..." : "Submit Integration Request"}
                            </Button>
                          </form>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="rounded-full bg-green-100 p-3 mb-4">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Request Submitted Successfully</h3>
                            <p className="text-gray-500 mb-6 max-w-md">
                              Thank you for your interest in integrating with MEDITRACK. Our hospital integration team
                              will review your request and contact you within 2-3 business days to discuss next steps.
                            </p>
                            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-2">
                              Submit Another Request
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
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
