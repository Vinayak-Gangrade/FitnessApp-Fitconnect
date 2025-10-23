"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface FamilyMemberProgress {
  id: string
  name: string
  mode: "children" | "senior" | "standard"
  avatar: string
  weeklyWorkouts: number
  totalCalories: number
  streak: number
  lastActivity: Date
  achievements: string[]
}

interface ProgressSharingProps {
  currentUser: string
}

export function ProgressSharing({ currentUser }: ProgressSharingProps) {
  const [familyMembers] = useState<FamilyMemberProgress[]>([
    {
      id: "1",
      name: "Mom",
      mode: "standard",
      avatar: "👩",
      weeklyWorkouts: 5,
      totalCalories: 1850,
      streak: 12,
      lastActivity: new Date(Date.now() - 3600000),
      achievements: ["Consistency King", "Calorie Crusher"],
    },
    {
      id: "2",
      name: "Dad",
      mode: "standard",
      avatar: "👨",
      weeklyWorkouts: 4,
      totalCalories: 1620,
      streak: 8,
      lastActivity: new Date(Date.now() - 7200000),
      achievements: ["First Step", "Workout Warrior"],
    },
    {
      id: "3",
      name: "Tommy",
      mode: "children",
      avatar: "👦",
      weeklyWorkouts: 6,
      totalCalories: 450,
      streak: 15,
      lastActivity: new Date(Date.now() - 1800000),
      achievements: ["Game Master", "Energy Bunny"],
    },
    {
      id: "4",
      name: "Grandma",
      mode: "senior",
      avatar: "👵",
      weeklyWorkouts: 3,
      totalCalories: 280,
      streak: 5,
      lastActivity: new Date(Date.now() - 86400000),
      achievements: ["Gentle Warrior", "Community Star"],
    },
  ])

  const getActivityStatus = (lastActivity: Date) => {
    const hoursAgo = (Date.now() - lastActivity.getTime()) / (1000 * 60 * 60)
    if (hoursAgo < 1) return "Active now"
    if (hoursAgo < 24) return `Active ${Math.round(hoursAgo)}h ago`
    return "Inactive"
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Family Progress</h2>
        <p className="text-muted-foreground">See how your family members are doing</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {familyMembers.map((member) => (
          <Card key={member.id} className="border-border bg-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{member.avatar}</div>
                  <div>
                    <CardTitle className="text-foreground">{member.name}</CardTitle>
                    <CardDescription className="text-muted-foreground text-xs">
                      {member.mode === "children" && "Kids Mode"}
                      {member.mode === "senior" && "Senior Mode"}
                      {member.mode === "standard" && "Standard Mode"}
                    </CardDescription>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    getActivityStatus(member.lastActivity) === "Active now"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {getActivityStatus(member.lastActivity)}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">{member.weeklyWorkouts}</p>
                  <p className="text-xs text-muted-foreground">Workouts</p>
                </div>
                <div className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">{member.totalCalories}</p>
                  <p className="text-xs text-muted-foreground">Calories</p>
                </div>
                <div className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">{member.streak}</p>
                  <p className="text-xs text-muted-foreground">Streak</p>
                </div>
              </div>

              {/* Achievements */}
              {member.achievements.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Recent Achievements</p>
                  <div className="flex flex-wrap gap-2">
                    {member.achievements.map((achievement) => (
                      <span key={achievement} className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Button */}
              <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted bg-transparent">
                Send Encouragement
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Family Stats Summary */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">Family Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{familyMembers.length}</p>
              <p className="text-sm text-muted-foreground">Family Members</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {familyMembers.reduce((sum, m) => sum + m.weeklyWorkouts, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Workouts</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {familyMembers.reduce((sum, m) => sum + m.totalCalories, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Calories</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {Math.round(familyMembers.reduce((sum, m) => sum + m.streak, 0) / familyMembers.length)}
              </p>
              <p className="text-sm text-muted-foreground">Avg Streak</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
