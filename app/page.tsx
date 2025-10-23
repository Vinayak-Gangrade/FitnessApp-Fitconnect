"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { ModeSelector } from "@/components/auth/mode-selector"
import { ProfileSetup } from "@/components/auth/profile-setup"
import { Dashboard } from "@/components/dashboard/dashboard"

interface UserProfile {
  name: string
  email: string
  mode: "children" | "senior" | "standard"
  ageGroup: string
  gender: string
  fitnessLevel: string
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<"login" | "mode" | "profile" | "dashboard">("login")
  const [user, setUser] = useState<UserProfile | null>(null)
  const [tempMode, setTempMode] = useState<"children" | "senior" | "standard" | null>(null)
  const [tempAgeGroup, setTempAgeGroup] = useState("")

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser({
      ...userData,
      mode: "standard",
      ageGroup: "",
      gender: "",
      fitnessLevel: "",
    })
    setCurrentStep("mode")
  }

  const handleModeSelect = (mode: "children" | "senior" | "standard", ageGroup: string) => {
    setTempMode(mode)
    setTempAgeGroup(ageGroup)
    setCurrentStep("profile")
  }

  const handleProfileComplete = (profile: {
    gender: string
    ageGroup: string
    mode: "children" | "senior" | "standard"
    fitnessLevel: string
  }) => {
    if (user) {
      setUser({
        ...user,
        ...profile,
      })
    }
    setCurrentStep("dashboard")
  }

  const handleLogout = () => {
    setCurrentStep("login")
    setUser(null)
    setTempMode(null)
    setTempAgeGroup("")
  }

  return (
    <main className="min-h-screen bg-background">
      {currentStep === "login" && <LoginForm onLogin={handleLogin} />}
      {currentStep === "mode" && <ModeSelector onModeSelect={handleModeSelect} />}
      {currentStep === "profile" && tempMode && (
        <ProfileSetup onProfileComplete={handleProfileComplete} mode={tempMode} ageGroup={tempAgeGroup} />
      )}
      {currentStep === "dashboard" && user && <Dashboard user={user} onLogout={handleLogout} />}
    </main>
  )
}
