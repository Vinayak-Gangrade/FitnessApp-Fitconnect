"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Achievement {
  id: number
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedDate?: Date
  progress?: number
  maxProgress?: number
}

interface AchievementsProps {
  workouts: Array<{
    id: number
    type: string
    duration: number
    distance: number
    calories: number
    date: Date
  }>
}

export function Achievements({ workouts }: AchievementsProps) {
  const calculateAchievements = (): Achievement[] => {
    const totalWorkouts = workouts.length
    const totalCalories = workouts.reduce((sum, w) => sum + w.calories, 0)
    const totalDistance = workouts.reduce((sum, w) => sum + w.distance, 0)
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0)

    // Calculate streak
    const today = new Date()
    let streak = 0
    const currentDate = new Date(today)
    const workoutDates = new Set(workouts.map((w) => w.date.toDateString()))

    while (workoutDates.has(currentDate.toDateString())) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }

    return [
      {
        id: 1,
        name: "First Step",
        description: "Complete your first workout",
        icon: "🎯",
        unlocked: totalWorkouts >= 1,
        progress: Math.min(totalWorkouts, 1),
        maxProgress: 1,
      },
      {
        id: 2,
        name: "Consistency King",
        description: "Maintain a 7-day workout streak",
        icon: "🔥",
        unlocked: streak >= 7,
        progress: Math.min(streak, 7),
        maxProgress: 7,
      },
      {
        id: 3,
        name: "Calorie Crusher",
        description: "Burn 5,000 calories total",
        icon: "💥",
        unlocked: totalCalories >= 5000,
        progress: Math.min(totalCalories, 5000),
        maxProgress: 5000,
      },
      {
        id: 4,
        name: "Distance Runner",
        description: "Run 50 km total",
        icon: "🏃",
        unlocked: totalDistance >= 50,
        progress: Math.min(totalDistance, 50),
        maxProgress: 50,
      },
      {
        id: 5,
        name: "Workout Warrior",
        description: "Complete 20 workouts",
        icon: "⚔️",
        unlocked: totalWorkouts >= 20,
        progress: Math.min(totalWorkouts, 20),
        maxProgress: 20,
      },
      {
        id: 6,
        name: "Iron Dedication",
        description: "Spend 1,000 minutes exercising",
        icon: "🏋️",
        unlocked: totalDuration >= 1000,
        progress: Math.min(totalDuration, 1000),
        maxProgress: 1000,
      },
    ]
  }

  const achievements = calculateAchievements()
  const unlockedCount = achievements.filter((a) => a.unlocked).length
  const totalAchievements = achievements.length

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Your Achievements</CardTitle>
          <CardDescription className="text-muted-foreground">
            {unlockedCount} of {totalAchievements} achievements unlocked
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full bg-secondary rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all"
              style={{ width: `${(unlockedCount / totalAchievements) * 100}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {Math.round((unlockedCount / totalAchievements) * 100)}% complete
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            className={`border-border transition-all ${
              achievement.unlocked ? "bg-card" : "bg-secondary/50 opacity-60"
            }`}
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{achievement.icon}</span>
                {achievement.unlocked && <Badge className="bg-primary text-primary-foreground">Unlocked</Badge>}
              </div>
              <h3 className="font-semibold text-foreground mb-1">{achievement.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{achievement.description}</p>

              {achievement.progress !== undefined && achievement.maxProgress !== undefined && (
                <div>
                  <div className="w-full bg-secondary rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full transition-all ${achievement.unlocked ? "bg-primary" : "bg-muted"}`}
                      style={{
                        width: `${(achievement.progress / achievement.maxProgress) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {achievement.progress} / {achievement.maxProgress}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
