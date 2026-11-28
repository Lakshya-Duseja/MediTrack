export interface Patient {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  address: {
    street: string
    city: string
    state: string
    zipCode: string
  }
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  insurance: {
    provider: string
    policyNumber: string
    groupNumber: string
  }
  medicalHistory: MedicalRecord[]
  medications: Medication[]
  allergies: Allergy[]
  vitals: Vital[]
  appointments: Appointment[]
  createdAt: string
  updatedAt: string
}

export interface HealthcareProfessional {
  id: string
  firstName: string
  lastName: string
  email: string
  password: string // added password field
  phone: string
  specialization: string
  licenseNumber: string
  department: string
  organization: {
    name: string
    address: string
    phone: string
    email: string
  }
  patients: string[] // patient IDs
  createdAt: string
  updatedAt: string
}

export interface MedicalRecord {
  id: string
  patientId: string
  date: string
  diagnosis: string
  treatment: string
  notes: string
  doctorId: string
  doctorName: string
}

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  startDate: string
  endDate?: string
  prescribedBy: string
  notes?: string
}

export interface Allergy {
  id: string
  allergen: string
  severity: "mild" | "moderate" | "severe"
  reaction: string
  notes?: string
}

export interface Vital {
  id: string
  date: string
  bloodPressure: {
    systolic: number
    diastolic: number
  }
  heartRate: number
  temperature: number
  weight: number
  height: number
  recordedBy: string
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  patientName: string
  doctorName: string
  date: string
  time: string
  type: "consultation" | "follow-up" | "emergency" | "routine"
  status: "scheduled" | "completed" | "cancelled" | "no-show"
  notes?: string
  duration: number // in minutes
}

export interface Notification {
  id: string
  userId: string
  userType: "patient" | "healthcare"
  type: "appointment" | "medication" | "test-result" | "system" | "emergency"
  priority: "low" | "medium" | "high" | "urgent"
  title: string
  message: string
  isRead: boolean
  actionRequired: boolean
  createdAt: string
  expiresAt?: string
}

// Mock Database Class
class MockDatabase {
  private patients: Map<string, Patient> = new Map()
  private healthcareProfessionals: Map<string, HealthcareProfessional> = new Map()
  private appointments: Map<string, Appointment> = new Map()
  private notifications: Map<string, Notification> = new Map()

  constructor() {
    this.initializeData()
  }

  private initializeData() {
    // Initialize with realistic sample data
    const samplePatients: Patient[] = [
      {
        id: "pat-001",
        firstName: "John",
        lastName: "Smith",
        email: "john.smith@email.com",
        phone: "(555) 123-4567",
        dateOfBirth: "1985-03-15",
        gender: "male",
        address: {
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
        },
        emergencyContact: {
          name: "Jane Smith",
          relationship: "Spouse",
          phone: "(555) 123-4568",
        },
        insurance: {
          provider: "Blue Cross Blue Shield",
          policyNumber: "BC123456789",
          groupNumber: "GRP001",
        },
        medicalHistory: [
          {
            id: "med-001",
            patientId: "pat-001",
            date: "2024-01-15",
            diagnosis: "Hypertension",
            treatment: "Lifestyle changes and medication",
            notes: "Patient advised to reduce sodium intake",
            doctorId: "doc-001",
            doctorName: "Dr. Sarah Johnson",
          },
        ],
        medications: [
          {
            id: "med-001",
            name: "Lisinopril",
            dosage: "10mg",
            frequency: "Once daily",
            startDate: "2024-01-15",
            prescribedBy: "Dr. Sarah Johnson",
            notes: "Take with food",
          },
        ],
        allergies: [
          {
            id: "all-001",
            allergen: "Penicillin",
            severity: "severe",
            reaction: "Anaphylaxis",
            notes: "Carry EpiPen at all times",
          },
        ],
        vitals: [
          {
            id: "vit-001",
            date: "2024-01-15",
            bloodPressure: { systolic: 140, diastolic: 90 },
            heartRate: 72,
            temperature: 98.6,
            weight: 180,
            height: 70,
            recordedBy: "Nurse Williams",
          },
        ],
        appointments: [],
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-15T00:00:00Z",
      },
      {
        id: "pat-002",
        firstName: "Emily",
        lastName: "Davis",
        email: "emily.davis@email.com",
        phone: "(555) 234-5678",
        dateOfBirth: "1992-07-22",
        gender: "female",
        address: {
          street: "456 Oak Ave",
          city: "Los Angeles",
          state: "CA",
          zipCode: "90210",
        },
        emergencyContact: {
          name: "Michael Davis",
          relationship: "Brother",
          phone: "(555) 234-5679",
        },
        insurance: {
          provider: "Aetna",
          policyNumber: "AET987654321",
          groupNumber: "GRP002",
        },
        medicalHistory: [],
        medications: [],
        allergies: [],
        vitals: [],
        appointments: [],
        createdAt: "2024-01-02T00:00:00Z",
        updatedAt: "2024-01-02T00:00:00Z",
      },
    ]

    const sampleDoctors: HealthcareProfessional[] = [
      {
        id: "doc-001",
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah.johnson@hospital.com",
        phone: "(555) 345-6789",
        specialization: "Cardiology",
        licenseNumber: "MD123456",
        department: "Cardiology",
        organization: {
          name: "Metropolitan General Hospital",
          address: "789 Hospital Blvd, New York, NY 10001",
          phone: "(555) 100-2000",
          email: "info@metgeneral.com",
        },
        patients: ["pat-001"],
        createdAt: "2023-01-01T00:00:00Z",
        updatedAt: "2024-01-15T00:00:00Z",
        password: "password123", // added password field
      },
    ]

    const sampleAppointments: Appointment[] = [
      {
        id: "app-001",
        patientId: "pat-001",
        doctorId: "doc-001",
        patientName: "John Smith",
        doctorName: "Dr. Sarah Johnson",
        date: "2024-02-15",
        time: "10:00 AM",
        type: "follow-up",
        status: "scheduled",
        notes: "Follow-up for hypertension treatment",
        duration: 30,
      },
      {
        id: "app-002",
        patientId: "pat-002",
        doctorId: "doc-001",
        patientName: "Emily Davis",
        doctorName: "Dr. Sarah Johnson",
        date: "2024-02-16",
        time: "2:00 PM",
        type: "consultation",
        status: "scheduled",
        notes: "Initial consultation",
        duration: 45,
      },
    ]

    // Load data into maps
    samplePatients.forEach((patient) => this.patients.set(patient.id, patient))
    sampleDoctors.forEach((doctor) => this.healthcareProfessionals.set(doctor.id, doctor))
    sampleAppointments.forEach((appointment) => this.appointments.set(appointment.id, appointment))

    // Generate sample notifications
    this.generateSampleNotifications()
  }

  private generateSampleNotifications() {
    const notifications: Notification[] = [
      {
        id: "not-001",
        userId: "pat-001",
        userType: "patient",
        type: "appointment",
        priority: "medium",
        title: "Upcoming Appointment",
        message: "You have an appointment with Dr. Sarah Johnson tomorrow at 10:00 AM",
        isRead: false,
        actionRequired: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "not-002",
        userId: "doc-001",
        userType: "healthcare",
        type: "system",
        priority: "high",
        title: "New Patient Registration",
        message: "Emily Davis has registered and needs initial consultation",
        isRead: false,
        actionRequired: true,
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      },
    ]

    notifications.forEach((notification) => this.notifications.set(notification.id, notification))
  }

  // Patient operations
  async getPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values())
  }

  async getPatient(id: string): Promise<Patient | null> {
    return this.patients.get(id) || null
  }

  async createPatient(patient: Omit<Patient, "id" | "createdAt" | "updatedAt">): Promise<Patient> {
    const newPatient: Patient = {
      ...patient,
      id: `pat-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    this.patients.set(newPatient.id, newPatient)
    return newPatient
  }

  async updatePatient(id: string, updates: Partial<Patient>): Promise<Patient | null> {
    const patient = this.patients.get(id)
    if (!patient) return null

    const updatedPatient = {
      ...patient,
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    this.patients.set(id, updatedPatient)
    return updatedPatient
  }

  // Healthcare Professional operations
  async getHealthcareProfessional(id: string): Promise<HealthcareProfessional | null> {
    return this.healthcareProfessionals.get(id) || null
  }

  async createHealthcareProfessional(
    professional: Omit<HealthcareProfessional, "id" | "createdAt" | "updatedAt" | "patients">,
  ): Promise<HealthcareProfessional> {
    const newProfessional: HealthcareProfessional = {
      ...professional,
      id: `doc-${Date.now()}`,
      patients: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    this.healthcareProfessionals.set(newProfessional.id, newProfessional)
    return newProfessional
  }

  async updateHealthcareProfessional(
    id: string,
    updates: Partial<HealthcareProfessional>,
  ): Promise<HealthcareProfessional | null> {
    const professional = this.healthcareProfessionals.get(id)
    if (!professional) return null

    const updated = {
      ...professional,
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    this.healthcareProfessionals.set(id, updated)
    return updated
  }

  // Appointment operations
  async getAppointments(userId?: string, userType?: "patient" | "healthcare"): Promise<Appointment[]> {
    const appointments = Array.from(this.appointments.values())
    if (!userId) return appointments

    return appointments.filter((appointment) =>
      userType === "patient" ? appointment.patientId === userId : appointment.doctorId === userId,
    )
  }

  async createAppointment(appointment: Omit<Appointment, "id">): Promise<Appointment> {
    const newAppointment: Appointment = {
      ...appointment,
      id: `app-${Date.now()}`,
    }
    this.appointments.set(newAppointment.id, newAppointment)
    return newAppointment
  }

  async updateAppointment(id: string, updates: Partial<Appointment>): Promise<Appointment | null> {
    const appointment = this.appointments.get(id)
    if (!appointment) return null

    const updated = { ...appointment, ...updates }
    this.appointments.set(id, updated)
    return updated
  }

  // Notification operations
  async getNotifications(userId: string, userType: "patient" | "healthcare"): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter((notification) => notification.userId === userId && notification.userType === userType)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async markNotificationAsRead(id: string): Promise<boolean> {
    const notification = this.notifications.get(id)
    if (!notification) return false

    notification.isRead = true
    this.notifications.set(id, notification)
    return true
  }

  async deleteNotification(id: string): Promise<boolean> {
    return this.notifications.delete(id)
  }

  // Authentication simulation
  async authenticateUser(
    email: string,
    password: string,
    userType: "patient" | "healthcare",
  ): Promise<{ user: Patient | HealthcareProfessional; token: string } | null> {
    const users =
      userType === "patient" ? Array.from(this.patients.values()) : Array.from(this.healthcareProfessionals.values())

    const user = users.find((u) => u.email === email)
    if (!user) return null

    if (userType === "healthcare") {
      const professional = user as HealthcareProfessional
      if (professional.password !== password) return null
    }

    const token = `token-${user.id}-${Date.now()}`
    return { user, token }
  }

  // Fingerprint authentication simulation
  async authenticateFingerprint(
    fingerprintData: string,
    userType: "patient" | "healthcare",
  ): Promise<{ user: Patient | HealthcareProfessional; token: string } | null> {
    // Simulate fingerprint matching (in real app, this would use biometric APIs)
    const users =
      userType === "patient" ? Array.from(this.patients.values()) : Array.from(this.healthcareProfessionals.values())

    // For demo, return first user (in real app, match fingerprint)
    const user = users[0]
    if (!user) return null

    const token = `fingerprint-token-${user.id}-${Date.now()}`
    return { user, token }
  }
}

// Export singleton instance
export const mockDB = new MockDatabase()

// Storage utilities for persistence
export const storage = {
  save: (key: string, data: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data))
    }
  },

  load: (key: string) => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : null
    }
    return null
  },

  remove: (key: string) => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key)
    }
  },
}
