"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ModeSelectorProps {
  onModeSelect: (mode: "children" | "senior" | "standard", ageGroup: string) => void
}

export function ModeSelector({ onModeSelect }: ModeSelectorProps) {
  const [selectedMode, setSelectedMode] = useState<"children" | "senior" | "standard" | null>(null)
  const [ageGroup, setAgeGroup] = useState("")

  const handleConfirm = () => {
    if (selectedMode && ageGroup) {
      onModeSelect(selectedMode, ageGroup)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <Card className="w-full max-w-2xl border-border bg-card">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl text-foreground">Choose Your FitConnect Experience</CardTitle>
          <CardDescription className="text-muted-foreground">
            Select the mode that best fits your fitness journey
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Mode Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Children Mode */}
            <button
              onClick={() => setSelectedMode("children")}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedMode === "children"
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <div className="text-4xl mb-3">🎮</div>
              <h3 className="font-bold text-foreground mb-2">Children Mode</h3>
              <p className="text-sm text-muted-foreground">
                Fun mini-games, avatar customization, and exciting challenges
              </p>
            </button>

            {/* Senior Mode */}
            <button
              onClick={() => setSelectedMode("senior")}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedMode === "senior"
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <div className="text-4xl mb-3">🧘</div>
              <h3 className="font-bold text-foreground mb-2">Senior Mode</h3>
              <p className="text-sm text-muted-foreground">Gentle exercises, simple interface, and community support</p>
            </button>

            {/* Standard Mode */}
            <button
              onClick={() => setSelectedMode("standard")}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedMode === "standard"
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <div className="text-4xl mb-3">💪</div>
              <h3 className="font-bold text-foreground mb-2">Standard Mode</h3>
              <p className="text-sm text-muted-foreground">Full-featured fitness tracking and analytics</p>
            </button>
          </div>

          {/* Age Group Selection */}
          {selectedMode && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Select Your Age Group</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["Under 13", "13-17", "18-35", "36-55", "56-70", "70+"].map((group) => (
                  <button
                    key={group}
                    onClick={() => setAgeGroup(group)}
                    className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                      ageGroup === group
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Confirm Button */}
          <Button
            onClick={handleConfirm}
            disabled={!selectedMode || !ageGroup}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold disabled:opacity-50"
          >
            Continue to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
