"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface LeaderboardProps {
  userName: string
  workouts: Array<{
    id: number
    type: string
    duration: number
    distance: number
    calories: number
    date: Date
  }>
}

export function Leaderboard({ userName, workouts }: LeaderboardProps) {
  // Mock leaderboard data with user's stats
  const userStats = {
    name: userName,
    points: workouts.reduce((sum, w) => sum + w.calories, 0),
    workouts: workouts.length,
    rank: 3,
  }

  const leaderboardData = [
    { name: "Alex Chen", points: 12500, workouts: 45, rank: 1 },
    { name: "Jordan Smith", points: 11200, workouts: 42, rank: 2 },
    { name: userStats.name, points: userStats.points, workouts: userStats.workouts, rank: 3, isUser: true },
    { name: "Casey Johnson", points: 8900, workouts: 35, rank: 4 },
    { name: "Morgan Lee", points: 7600, workouts: 30, rank: 5 },
  ]

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇"
      case 2:
        return "🥈"
      case 3:
        return "🥉"
      default:
        return "•"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Leaderboard</CardTitle>
        <CardDescription className="text-muted-foreground">Top performers this month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {leaderboardData.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                entry.isUser ? "bg-primary/10 border-primary/30" : "bg-secondary border-border hover:bg-secondary/80"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl w-8 text-center">{getMedalIcon(entry.rank)}</span>
                <div>
                  <p className={`font-semibold ${entry.isUser ? "text-primary" : "text-foreground"}`}>
                    {entry.name}
                    {entry.isUser && <Badge className="ml-2 bg-primary text-primary-foreground">You</Badge>}
                  </p>
                  <p className="text-sm text-muted-foreground">{entry.workouts} workouts</p>
                </div>
              </div>
              <p className="font-bold text-lg text-accent">{entry.points.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
