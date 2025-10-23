"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Goal {
  id: number
  name: string
  target: number
  current: number
  unit: string
  icon: string
}

export function GoalTracker() {
  const [goals, setGoals] = useState<Goal[]>([
    { id: 1, name: "Weekly Workouts", target: 5, current: 3, unit: "workouts", icon: "🎯" },
    { id: 2, name: "Calories Burned", target: 2000, current: 1350, unit: "cal", icon: "🔥" },
    { id: 3, name: "Running Distance", target: 20, current: 12, unit: "km", icon: "🏃" },
  ])

  const [newGoal, setNewGoal] = useState({ name: "", target: "" })

  const handleAddGoal = () => {
    if (newGoal.name && newGoal.target) {
      setGoals([
        ...goals,
        {
          id: goals.length + 1,
          name: newGoal.name,
          target: Number.parseInt(newGoal.target),
          current: 0,
          unit: "units",
          icon: "🎯",
        },
      ])
      setNewGoal({ name: "", target: "" })
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Set New Goal</CardTitle>
          <CardDescription className="text-muted-foreground">Create a fitness goal to stay motivated</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Goal name"
              value={newGoal.name}
              onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
            <Input
              type="number"
              placeholder="Target"
              value={newGoal.target}
              onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
              className="w-24 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
            <Button onClick={handleAddGoal} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const progress = (goal.current / goal.target) * 100
          return (
            <Card key={goal.id} className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{goal.name}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {goal.current} / {goal.target} {goal.unit}
                    </p>
                  </div>
                  <span className="text-3xl">{goal.icon}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{Math.round(progress)}% complete</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
