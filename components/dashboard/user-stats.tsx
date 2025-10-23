"use client"

import { Card, CardContent } from "@/components/ui/card"

interface UserStatsProps {
  workouts: Array<{
    id: number
    type: string
    duration: number
    distance: number
    calories: number
    date: Date
  }>
}

export function UserStats({ workouts }: UserStatsProps) {
  const calculateStats = () => {
    const today = new Date()
    let streak = 0
    const currentDate = new Date(today)
    const workoutDates = new Set(workouts.map((w) => w.date.toDateString()))

    while (workoutDates.has(currentDate.toDateString())) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }

    const totalWorkouts = workouts.length
    const avgCalories =
      totalWorkouts > 0 ? Math.round(workouts.reduce((sum, w) => sum + w.calories, 0) / totalWorkouts) : 0
    const level = Math.floor(totalWorkouts / 5) + 1

    return { streak, level, avgCalories }
  }

  const { streak, level, avgCalories } = calculateStats()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Current Level</p>
            <p className="text-4xl font-bold text-primary">{level}</p>
            <p className="text-xs text-muted-foreground mt-2">Keep working to level up!</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Current Streak</p>
            <p className="text-4xl font-bold text-accent">{streak}</p>
            <p className="text-xs text-muted-foreground mt-2">days in a row</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-chart-2/20 to-chart-2/5 border-chart-2/30">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Avg Calories</p>
            <p className="text-4xl font-bold text-chart-2">{avgCalories}</p>
            <p className="text-xs text-muted-foreground mt-2">per workout</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
