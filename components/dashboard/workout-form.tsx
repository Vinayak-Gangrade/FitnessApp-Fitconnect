"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface WorkoutFormProps {
  onAddWorkout: (workout: {
    type: string
    duration: number
    distance: number
    calories: number
  }) => void
}

export function WorkoutForm({ onAddWorkout }: WorkoutFormProps) {
  const [formData, setFormData] = useState({
    type: "Running",
    duration: "",
    distance: "",
    calories: "",
  })

  const workoutTypes = ["Running", "Weight Training", "Cycling", "Swimming", "Yoga", "HIIT"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.duration && formData.calories) {
      onAddWorkout({
        type: formData.type,
        duration: Number.parseInt(formData.duration),
        distance: Number.parseFloat(formData.distance) || 0,
        calories: Number.parseInt(formData.calories),
      })
      setFormData({
        type: "Running",
        duration: "",
        distance: "",
        calories: "",
      })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <Card className="bg-card border-border max-w-2xl">
      <CardHeader>
        <CardTitle className="text-foreground">Log Workout</CardTitle>
        <CardDescription className="text-muted-foreground">Record your fitness activity</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Workout Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-input border border-border rounded-md text-foreground"
            >
              {workoutTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Duration (minutes)</label>
              <Input
                type="number"
                name="duration"
                placeholder="30"
                value={formData.duration}
                onChange={handleChange}
                className="mt-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Distance (km)</label>
              <Input
                type="number"
                name="distance"
                placeholder="5"
                step="0.1"
                value={formData.distance}
                onChange={handleChange}
                className="mt-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Calories Burned</label>
            <Input
              type="number"
              name="calories"
              placeholder="350"
              value={formData.calories}
              onChange={handleChange}
              className="mt-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Log Workout
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
