"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Exercise {
  id: string
  name: string
  description: string
  duration: number
  difficulty: "Easy" | "Moderate"
  benefits: string[]
  instructions: string[]
}

const GENTLE_EXERCISES: Exercise[] = [
  {
    id: "chair-yoga",
    name: "Chair Yoga",
    description: "Gentle yoga poses performed while seated",
    duration: 15,
    difficulty: "Easy",
    benefits: ["Flexibility", "Balance", "Relaxation"],
    instructions: [
      "Sit upright in a sturdy chair",
      "Perform gentle neck rolls",
      "Reach arms overhead and stretch",
      "Twist gently from side to side",
      "Hold each pose for 30 seconds",
    ],
  },
  {
    id: "walking",
    name: "Walking",
    description: "Gentle walking at a comfortable pace",
    duration: 20,
    difficulty: "Easy",
    benefits: ["Cardiovascular Health", "Leg Strength", "Mental Clarity"],
    instructions: [
      "Wear comfortable shoes",
      "Walk at a steady, comfortable pace",
      "Keep your posture upright",
      "Swing your arms naturally",
      "Stay hydrated",
    ],
  },
  {
    id: "tai-chi",
    name: "Tai Chi",
    description: "Slow, flowing movements for balance and calm",
    duration: 20,
    difficulty: "Easy",
    benefits: ["Balance", "Coordination", "Stress Relief"],
    instructions: [
      "Stand with feet shoulder-width apart",
      "Move slowly and deliberately",
      "Focus on smooth transitions",
      "Breathe deeply and evenly",
      "Maintain a calm, meditative state",
    ],
  },
  {
    id: "stretching",
    name: "Stretching Routine",
    description: "Full-body gentle stretching",
    duration: 10,
    difficulty: "Easy",
    benefits: ["Flexibility", "Mobility", "Reduced Stiffness"],
    instructions: [
      "Warm up with gentle movements",
      "Stretch each major muscle group",
      "Hold each stretch for 20-30 seconds",
      "Never bounce or force stretches",
      "Breathe slowly and deeply",
    ],
  },
  {
    id: "water-aerobics",
    name: "Water Aerobics",
    description: "Low-impact exercises in water",
    duration: 25,
    difficulty: "Moderate",
    benefits: ["Cardiovascular Health", "Joint Protection", "Full-Body Workout"],
    instructions: [
      "Enter the pool safely",
      "Perform gentle movements in water",
      "Use water resistance for strength",
      "Stay in shallow end if needed",
      "Exit safely when finished",
    ],
  },
  {
    id: "pilates",
    name: "Gentle Pilates",
    description: "Core-strengthening exercises at a slow pace",
    duration: 15,
    difficulty: "Moderate",
    benefits: ["Core Strength", "Posture", "Balance"],
    instructions: [
      "Lie on a mat or bed",
      "Engage your core gently",
      "Perform slow, controlled movements",
      "Focus on proper breathing",
      "Rest between exercises",
    ],
  },
]

interface GentleExercisesProps {
  onExerciseComplete: (exercise: Exercise) => void
}

export function GentleExercises({ onExerciseComplete }: GentleExercisesProps) {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])

  const handleComplete = (exercise: Exercise) => {
    setCompletedExercises([...completedExercises, exercise.id])
    onExerciseComplete(exercise)
    setSelectedExercise(null)
  }

  if (selectedExercise) {
    return (
      <div className="space-y-6">
        <Button
          onClick={() => setSelectedExercise(null)}
          variant="outline"
          className="border-border text-foreground hover:bg-muted"
        >
          Back to Exercises
        </Button>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-3xl text-foreground">{selectedExercise.name}</CardTitle>
            <CardDescription className="text-muted-foreground text-base">
              {selectedExercise.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Duration and Difficulty */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-2xl font-bold text-foreground">{selectedExercise.duration} min</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Difficulty</p>
                <p className="text-2xl font-bold text-foreground">{selectedExercise.difficulty}</p>
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Benefits</h3>
              <div className="flex flex-wrap gap-2">
                {selectedExercise.benefits.map((benefit) => (
                  <span key={benefit} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {benefit}
                  </span>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Instructions</h3>
              <ol className="space-y-2">
                {selectedExercise.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="font-bold text-primary flex-shrink-0">{index + 1}.</span>
                    <span className="text-foreground">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => handleComplete(selectedExercise)}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
              >
                Mark as Complete
              </Button>
              <Button
                onClick={() => setSelectedExercise(null)}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted py-6 text-lg"
              >
                Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Gentle Exercises</h2>
        <p className="text-muted-foreground">Choose an exercise that feels right for you today</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GENTLE_EXERCISES.map((exercise) => (
          <Card
            key={exercise.id}
            className={`border-2 cursor-pointer transition-all hover:border-primary ${
              completedExercises.includes(exercise.id) ? "border-green-500 bg-green-50" : "border-border"
            }`}
            onClick={() => setSelectedExercise(exercise)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-foreground">{exercise.name}</CardTitle>
                  <CardDescription className="text-muted-foreground">{exercise.description}</CardDescription>
                </div>
                {completedExercises.includes(exercise.id) && <span className="text-2xl">✓</span>}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-semibold text-foreground">{exercise.duration} minutes</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Difficulty:</span>
                <span className="font-semibold text-foreground">{exercise.difficulty}</span>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
