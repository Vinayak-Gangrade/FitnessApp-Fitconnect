"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface LeaderboardEntry {
  rank: number
  name: string
  avatar: string
  mode: "children" | "senior" | "standard"
  value: number
  trend: "up" | "down" | "stable"
}

interface LeaderboardsProps {
  userName: string
}

export function Leaderboards({ userName }: LeaderboardsProps) {
  const [activeLeaderboard, setActiveLeaderboard] = useState<"workouts" | "calories" | "streak" | "community">(
    "workouts",
  )

  const leaderboards = {
    workouts: [
      { rank: 1, name: "Alex", avatar: "👨", mode: "standard" as const, value: 87, trend: "up" as const },
      { rank: 2, name: "Sarah", avatar: "👩", mode: "standard" as const, value: 82, trend: "stable" as const },
      { rank: 3, name: "Tommy", avatar: "👦", mode: "children" as const, value: 76, trend: "up" as const },
      { rank: 4, name: "Mike", avatar: "👨", mode: "standard" as const, value: 71, trend: "down" as const },
      { rank: 5, name: userName, avatar: "👤", mode: "standard" as const, value: 65, trend: "up" as const },
    ],
    calories: [
      { rank: 1, name: "Jessica", avatar: "👩", mode: "standard" as const, value: 12500, trend: "up" as const },
      { rank: 2, name: "David", avatar: "👨", mode: "standard" as const, value: 11800, trend: "stable" as const },
      { rank: 3, name: "Sarah", avatar: "👩", mode: "standard" as const, value: 10200, trend: "up" as const },
      { rank: 4, name: userName, avatar: "👤", mode: "standard" as const, value: 9500, trend: "up" as const },
      { rank: 5, name: "Emma", avatar: "👩", mode: "standard" as const, value: 8900, trend: "down" as const },
    ],
    streak: [
      { rank: 1, name: "Robert", avatar: "👨", mode: "standard" as const, value: 120, trend: "up" as const },
      { rank: 2, name: "Lisa", avatar: "👩", mode: "standard" as const, value: 98, trend: "stable" as const },
      { rank: 3, name: "Tommy", avatar: "👦", mode: "children" as const, value: 87, trend: "up" as const },
      { rank: 4, name: userName, avatar: "👤", mode: "standard" as const, value: 45, trend: "up" as const },
      { rank: 5, name: "James", avatar: "👨", mode: "standard" as const, value: 32, trend: "down" as const },
    ],
    community: [
      { rank: 1, name: "Margaret", avatar: "👵", mode: "senior" as const, value: 156, trend: "up" as const },
      { rank: 2, name: "Dorothy", avatar: "👵", mode: "senior" as const, value: 142, trend: "stable" as const },
      { rank: 3, name: "Sarah", avatar: "👩", mode: "standard" as const, value: 128, trend: "up" as const },
      { rank: 4, name: userName, avatar: "👤", mode: "standard" as const, value: 95, trend: "up" as const },
      { rank: 5, name: "Robert", avatar: "👨", mode: "standard" as const, value: 87, trend: "down" as const },
    ],
  }

  const currentLeaderboard = leaderboards[activeLeaderboard]

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return "📈"
    if (trend === "down") return "📉"
    return "➡️"
  }

  const getLeaderboardLabel = (type: string) => {
    if (type === "workouts") return "Most Workouts"
    if (type === "calories") return "Most Calories Burned"
    if (type === "streak") return "Longest Streak"
    return "Community Engagement"
  }

  const getLeaderboardUnit = (type: string) => {
    if (type === "workouts") return "workouts"
    if (type === "calories") return "cal"
    if (type === "streak") return "days"
    return "points"
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Leaderboards</h2>
        <p className="text-muted-foreground">See how you rank against the community</p>
      </div>

      {/* Leaderboard Tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["workouts", "calories", "streak", "community"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setActiveLeaderboard(type)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeLeaderboard === type
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {getLeaderboardLabel(type)}
          </button>
        ))}
      </div>

      {/* Leaderboard */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">{getLeaderboardLabel(activeLeaderboard)}</CardTitle>
          <CardDescription className="text-muted-foreground">
            Top performers in the FitConnect community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentLeaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  entry.name === userName ? "border-primary bg-primary/10" : "border-border bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-2xl font-bold text-primary w-8 text-center">
                    {entry.rank === 1 && "🥇"}
                    {entry.rank === 2 && "🥈"}
                    {entry.rank === 3 && "🥉"}
                    {entry.rank > 3 && entry.rank}
                  </div>
                  <div className="text-3xl">{entry.avatar}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{entry.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.mode === "children" && "Kids Mode"}
                      {entry.mode === "senior" && "Senior Mode"}
                      {entry.mode === "standard" && "Standard Mode"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{entry.value}</p>
                    <p className="text-xs text-muted-foreground">{getLeaderboardUnit(activeLeaderboard)}</p>
                  </div>
                  <span className="text-2xl">{getTrendIcon(entry.trend)}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">Community Badges</CardTitle>
          <CardDescription className="text-muted-foreground">
            Earn badges by participating in the community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: "🌟", name: "Rising Star", description: "Reached top 10" },
              { emoji: "🔥", name: "On Fire", description: "7-day streak" },
              { emoji: "💪", name: "Iron Will", description: "30 workouts" },
              { emoji: "🤝", name: "Community Hero", description: "50 likes received" },
              { emoji: "🎯", name: "Goal Getter", description: "Completed 5 goals" },
              { emoji: "🏆", name: "Champion", description: "1st place finish" },
              { emoji: "📈", name: "Progress Master", description: "100% consistency" },
              { emoji: "✨", name: "Inspiration", description: "100 followers" },
            ].map((badge) => (
              <div key={badge.name} className="p-4 bg-muted rounded-lg text-center">
                <p className="text-4xl mb-2">{badge.emoji}</p>
                <p className="font-semibold text-foreground text-sm">{badge.name}</p>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
