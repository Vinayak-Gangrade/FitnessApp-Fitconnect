"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Workout {
  id: number
  type: string
  duration: number
  distance: number
  calories: number
  date: Date
}

interface WorkoutListProps {
  workouts: Workout[]
}

export function WorkoutList({ workouts }: WorkoutListProps) {
  const getWorkoutIcon = (type: string) => {
    const icons: Record<string, string> = {
      Running: "🏃",
      "Weight Training": "🏋️",
      Cycling: "🚴",
      Swimming: "🏊",
      Yoga: "🧘",
      HIIT: "⚡",
    }
    return icons[type] || "💪"
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Workouts</CardTitle>
        <CardDescription className="text-muted-foreground">Your latest fitness activities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {workouts.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No workouts logged yet</p>
          ) : (
            workouts.map((workout) => (
              <div
                key={workout.id}
                className="flex items-center justify-between p-4 bg-secondary rounded-lg border border-border hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{getWorkoutIcon(workout.type)}</span>
                  <div>
                    <p className="font-semibold text-foreground">{workout.type}</p>
                    <p className="text-sm text-muted-foreground">{workout.date.toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-accent">{workout.calories} cal</p>
                  <p className="text-sm text-muted-foreground">
                    {workout.duration} min
                    {workout.distance > 0 && ` • ${workout.distance} km`}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
