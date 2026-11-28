import { mockDB, type Patient, type HealthcareProfessional, type Appointment, type Notification } from "./mock-database"
import { authService } from "./auth"

// Simulate API delay for realistic experience
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export class ApiService {
  private async simulateNetworkDelay() {
    await delay(Math.random() * 500 + 200) // 200-700ms delay
  }

  // Patient API
  async getPatients(): Promise<Patient[]> {
    await this.simulateNetworkDelay()
    return mockDB.getPatients()
  }

  async getPatient(id: string): Promise<Patient | null> {
    await this.simulateNetworkDelay()
    return mockDB.getPatient(id)
  }

  async updatePatient(id: string, updates: Partial<Patient>): Promise<Patient | null> {
    await this.simulateNetworkDelay()
    return mockDB.updatePatient(id, updates)
  }

  async getCurrentPatient(): Promise<Patient | null> {
    const user = authService.getCurrentUser()
    if (!user || user.userType !== "patient") return null
    return this.getPatient(user.id)
  }

  // Healthcare Professional API
  async getHealthcareProfessional(id: string): Promise<HealthcareProfessional | null> {
    await this.simulateNetworkDelay()
    return mockDB.getHealthcareProfessional(id)
  }

  async updateHealthcareProfessional(
    id: string,
    updates: Partial<HealthcareProfessional>,
  ): Promise<HealthcareProfessional | null> {
    await this.simulateNetworkDelay()
    return mockDB.updateHealthcareProfessional(id, updates)
  }

  async getCurrentHealthcareProfessional(): Promise<HealthcareProfessional | null> {
    const user = authService.getCurrentUser()
    if (!user || user.userType !== "healthcare") return null
    return this.getHealthcareProfessional(user.id)
  }

  // Appointment API
  async getAppointments(userId?: string, userType?: "patient" | "healthcare"): Promise<Appointment[]> {
    await this.simulateNetworkDelay()
    const user = authService.getCurrentUser()
    if (!user) return []

    return mockDB.getAppointments(userId || user.id, userType || user.userType)
  }

  async createAppointment(appointmentData: Omit<Appointment, "id">): Promise<Appointment> {
    await this.simulateNetworkDelay()
    return mockDB.createAppointment(appointmentData)
  }

  async updateAppointment(id: string, updates: Partial<Appointment>): Promise<Appointment | null> {
    await this.simulateNetworkDelay()
    return mockDB.updateAppointment(id, updates)
  }

  async cancelAppointment(id: string): Promise<boolean> {
    await this.simulateNetworkDelay()
    const result = await mockDB.updateAppointment(id, { status: "cancelled" })
    return result !== null
  }

  // Notification API
  async getNotifications(): Promise<Notification[]> {
    await this.simulateNetworkDelay()
    const user = authService.getCurrentUser()
    if (!user) return []

    return mockDB.getNotifications(user.id, user.userType)
  }

  async markNotificationAsRead(id: string): Promise<boolean> {
    await this.simulateNetworkDelay()
    return mockDB.markNotificationAsRead(id)
  }

  async deleteNotification(id: string): Promise<boolean> {
    await this.simulateNetworkDelay()
    return mockDB.deleteNotification(id)
  }

  // Search API
  async searchPatients(query: string): Promise<Patient[]> {
    await this.simulateNetworkDelay()
    const patients = await mockDB.getPatients()

    if (!query.trim()) return patients

    const searchTerm = query.toLowerCase()
    return patients.filter(
      (patient) =>
        patient.firstName.toLowerCase().includes(searchTerm) ||
        patient.lastName.toLowerCase().includes(searchTerm) ||
        patient.email.toLowerCase().includes(searchTerm) ||
        patient.phone.includes(searchTerm),
    )
  }

  // Medical Records API
  async addMedicalRecord(patientId: string, record: Omit<any, "id" | "patientId">): Promise<boolean> {
    await this.simulateNetworkDelay()
    const patient = await mockDB.getPatient(patientId)
    if (!patient) return false

    const newRecord = {
      ...record,
      id: `med-${Date.now()}`,
      patientId,
    }

    patient.medicalHistory.push(newRecord)
    await mockDB.updatePatient(patientId, { medicalHistory: patient.medicalHistory })
    return true
  }

  async addMedication(patientId: string, medication: Omit<any, "id">): Promise<boolean> {
    await this.simulateNetworkDelay()
    const patient = await mockDB.getPatient(patientId)
    if (!patient) return false

    const newMedication = {
      ...medication,
      id: `med-${Date.now()}`,
    }

    patient.medications.push(newMedication)
    await mockDB.updatePatient(patientId, { medications: patient.medications })
    return true
  }

  async addVital(patientId: string, vital: Omit<any, "id">): Promise<boolean> {
    await this.simulateNetworkDelay()
    const patient = await mockDB.getPatient(patientId)
    if (!patient) return false

    const newVital = {
      ...vital,
      id: `vit-${Date.now()}`,
    }

    patient.vitals.push(newVital)
    await mockDB.updatePatient(patientId, { vitals: patient.vitals })
    return true
  }

  async createPatient(patientData: Partial<Patient>): Promise<Patient | null> {
    await this.simulateNetworkDelay()
    return mockDB.createPatient(patientData)
  }
}

export const apiService = new ApiService()
