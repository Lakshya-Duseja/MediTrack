"use client"

import { mockDB, storage } from "./mock-database"

export interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
  userType: "patient" | "healthcare"
  token: string
}

class AuthService {
  private currentUser: AuthUser | null = null

  constructor() {
    // Load user from localStorage on initialization
    this.loadUserFromStorage()
  }

  private loadUserFromStorage() {
    const userData = storage.load("auth_user")
    if (userData) {
      this.currentUser = userData
    }
  }

  private saveUserToStorage(user: AuthUser) {
    storage.save("auth_user", user)
  }

  async login(email: string, password: string, userType: "patient" | "healthcare"): Promise<AuthUser | null> {
    try {
      const result = await mockDB.authenticateUser(email, password, userType)
      if (!result) return null

      const authUser: AuthUser = {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        userType,
        token: result.token,
      }

      this.currentUser = authUser
      this.saveUserToStorage(authUser)
      return authUser
    } catch (error) {
      console.error("Login error:", error)
      return null
    }
  }

  async loginWithFingerprint(fingerprintData: string, userType: "patient" | "healthcare"): Promise<AuthUser | null> {
    try {
      const result = await mockDB.authenticateFingerprint(fingerprintData, userType)
      if (!result) return null

      const authUser: AuthUser = {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        userType,
        token: result.token,
      }

      this.currentUser = authUser
      this.saveUserToStorage(authUser)
      return authUser
    } catch (error) {
      console.error("Fingerprint login error:", error)
      return null
    }
  }

  async register(userData: {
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
  }): Promise<AuthUser | null> {
    try {
      const newPatient = await mockDB.createPatient({
        ...userData,
        medicalHistory: [],
        medications: [],
        allergies: [],
        vitals: [],
        appointments: [],
      })

      const authUser: AuthUser = {
        id: newPatient.id,
        email: newPatient.email,
        firstName: newPatient.firstName,
        lastName: newPatient.lastName,
        userType: "patient",
        token: `token-${newPatient.id}-${Date.now()}`,
      }

      this.currentUser = authUser
      this.saveUserToStorage(authUser)
      return authUser
    } catch (error) {
      console.error("Registration error:", error)
      return null
    }
  }

  async registerHealthcareProfessional(userData: {
    firstName: string
    lastName: string
    email: string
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
    password: string // added password parameter
  }): Promise<AuthUser | null> {
    try {
      const newProfessional = await mockDB.createHealthcareProfessional(userData)

      const authUser: AuthUser = {
        id: newProfessional.id,
        email: newProfessional.email,
        firstName: newProfessional.firstName,
        lastName: newProfessional.lastName,
        userType: "healthcare",
        token: `token-${newProfessional.id}-${Date.now()}`,
      }

      this.currentUser = authUser
      this.saveUserToStorage(authUser)
      return authUser
    } catch (error) {
      console.error("Healthcare professional registration error:", error)
      return null
    }
  }

  logout() {
    this.currentUser = null
    storage.remove("auth_user")
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null
  }

  isPatient(): boolean {
    return this.currentUser?.userType === "patient"
  }

  isHealthcareProfessional(): boolean {
    return this.currentUser?.userType === "healthcare"
  }

  // Simulate token validation
  async validateToken(token: string): Promise<boolean> {
    // In a real app, this would validate with the server
    return token.startsWith("token-") || token.startsWith("fingerprint-token-")
  }
}

export const authService = new AuthService()

// React hook for authentication
import { useState, useEffect } from "react"

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(authService.getCurrentUser())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Listen for auth changes
    const checkAuth = () => {
      setUser(authService.getCurrentUser())
    }

    // Check auth on mount
    checkAuth()

    // Set up periodic check (in real app, you'd use proper event listeners)
    const interval = setInterval(checkAuth, 1000)
    return () => clearInterval(interval)
  }, [])

  const login = async (email: string, password: string, userType: "patient" | "healthcare") => {
    setLoading(true)
    try {
      const result = await authService.login(email, password, userType)
      setUser(result)
      return result
    } finally {
      setLoading(false)
    }
  }

  const loginWithFingerprint = async (fingerprintData: string, userType: "patient" | "healthcare") => {
    setLoading(true)
    try {
      const result = await authService.loginWithFingerprint(fingerprintData, userType)
      setUser(result)
      return result
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData: any) => {
    setLoading(true)
    try {
      const result = await authService.register(userData)
      setUser(result)
      return result
    } finally {
      setLoading(false)
    }
  }

  const registerHealthcareProfessional = async (userData: any) => {
    setLoading(true)
    try {
      const result = await authService.registerHealthcareProfessional(userData)
      setUser(result)
      return result
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return {
    user,
    loading,
    login,
    loginWithFingerprint,
    register,
    registerHealthcareProfessional, // Added to return object
    logout,
    isAuthenticated: !!user,
    isPatient: user?.userType === "patient",
    isHealthcareProfessional: user?.userType === "healthcare",
  }
}
