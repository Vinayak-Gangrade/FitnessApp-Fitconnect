"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ProfileSetupProps {
  onProfileComplete: (profile: {
    gender: string
    ageGroup: string
    mode: "children" | "senior" | "standard"
    fitnessLevel: string
  }) => void
  mode: "children" | "senior" | "standard"
  ageGroup: string
}

export function ProfileSetup({ onProfileComplete, mode, ageGroup }: ProfileSetupProps) {
  const [gender, setGender] = useState("")
  const [fitnessLevel, setFitnessLevel] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (gender && fitnessLevel) {
      onProfileComplete({
        gender,
        ageGroup,
        mode,
        fitnessLevel,
      })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <Card className="w-full max-w-md border-border bg-card">
        <CardHeader className="space-y-2">
          <CardTitle className="text-foreground">Complete Your Profile</CardTitle>
          <CardDescription className="text-muted-foreground">
            Help us personalize your fitness experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Gender Selection */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Gender</label>
              <div className="grid grid-cols-3 gap-2">
                {["Male", "Female", "Other"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`p-2 rounded-lg border transition-all text-sm font-medium ${
                      gender === g
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Fitness Level */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Fitness Level</label>
              <div className="space-y-2">
                {["Beginner", "Intermediate", "Advanced"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFitnessLevel(level)}
                    className={`w-full p-3 rounded-lg border transition-all text-sm font-medium text-left ${
                      fitnessLevel === level
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              disabled={!gender || !fitnessLevel}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold disabled:opacity-50"
            >
              Complete Setup
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
