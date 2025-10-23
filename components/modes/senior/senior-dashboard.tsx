"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GentleExercises } from "./gentle-exercises"
import { CommunityBoard } from "./community-board"

interface SeniorDashboardProps {
  userName: string
  onLogout: () => void
}

interface Exercise {
  id: string
  name: string
  description: string
  duration: number
  difficulty: "Easy" | "Moderate"
  benefits: string[]
  instructions: string[]
}

export function SeniorDashboard({ userName, onLogout }: SeniorDashboardProps) {
  const [activeTab, setActiveTab] = useState<"exercises" | "community" | "health">("exercises")
  const [completedExercises, setCompletedExercises] = useState(0)
  const [totalMinutes, setTotalMinutes] = useState(0)

  const handleExerciseComplete = (exercise: Exercise) => {
    setCompletedExercises(completedExercises + 1)
    setTotalMinutes(totalMinutes + exercise.duration)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">FitConnect Senior</h1>
            <p className="text-lg text-gray-600 mt-1">Welcome, {userName}</p>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-100 py-2 px-6 text-base bg-transparent"
          >
            Sign Out
          </Button>
        </div>
      </header>

      {/* Health Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-base font-medium">Exercises Completed</p>
                <p className="text-5xl font-bold text-blue-600 mt-3">{completedExercises}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-base font-medium">Total Minutes</p>
                <p className="text-5xl font-bold text-green-600 mt-3">{totalMinutes}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-base font-medium">Current Streak</p>
                <p className="text-5xl font-bold text-teal-600 mt-3">5 days</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          {(["exercises", "community", "health"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-base transition-all ${
                activeTab === tab ? "bg-teal-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab === "exercises" && "Exercises"}
              {tab === "community" && "Community"}
              {tab === "health" && "Health Tips"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {activeTab === "exercises" && <GentleExercises onExerciseComplete={handleExerciseComplete} />}
          {activeTab === "community" && <CommunityBoard userName={userName} />}
          {activeTab === "health" && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mb-4">Daily Health Tips</h2>
              <Card className="border-border bg-muted">
                <CardContent className="pt-6">
                  <p className="text-foreground text-lg">
                    Stay hydrated! Drink at least 8 glasses of water daily to maintain good health and energy levels.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border bg-muted">
                <CardContent className="pt-6">
                  <p className="text-foreground text-lg">
                    Get enough sleep. Aim for 7-9 hours of quality sleep each night for better recovery and health.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
