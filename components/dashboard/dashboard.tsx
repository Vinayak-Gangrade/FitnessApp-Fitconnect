"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { WorkoutForm } from "./workout-form"
import { WorkoutList } from "./workout-list"
import { ProgressChart } from "./progress-chart"
import { GoalTracker } from "./goal-tracker"
import { Achievements } from "./achievements"
import { UserStats } from "./user-stats"
import { Leaderboard } from "./leaderboard"
import { AvatarSystem, type UserAvatar } from "@/components/shared/avatar-system"
import { ChildrenDashboard } from "@/components/modes/children/children-dashboard"
import { SeniorDashboard } from "@/components/modes/senior/senior-dashboard"
import { FamilyChallenges } from "@/components/family/family-challenges"
import { ProgressSharing } from "@/components/family/progress-sharing"
import { CommunityHub } from "@/components/community/community-hub"

interface DashboardProps {
  user: {
    name: string
    email: string
    mode: "children" | "senior" | "standard"
    ageGroup: string
    gender: string
    fitnessLevel: string
  }
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "log" | "progress" | "goals" | "achievements" | "avatar" | "family" | "community"
  >("overview")
  const [workouts, setWorkouts] = useState([
    {
      id: 1,
      type: "Running",
      duration: 30,
      distance: 5,
      calories: 350,
      date: new Date(Date.now() - 86400000),
    },
    {
      id: 2,
      type: "Weight Training",
      duration: 45,
      distance: 0,
      calories: 280,
      date: new Date(Date.now() - 172800000),
    },
  ])
  const [userLevel, setUserLevel] = useState(5)
  const [userAvatar, setUserAvatar] = useState<UserAvatar>({
    id: "avatar-1",
    name: user.name,
    head: "😊",
    body: "👕",
    accessories: ["👒"],
    color: "#FF6B6B",
    outfit: "casual",
    level: userLevel,
    unlockedItems: [],
  })

  if (user.mode === "children") {
    return <ChildrenDashboard userName={user.name} onLogout={onLogout} />
  }

  if (user.mode === "senior") {
    return <SeniorDashboard userName={user.name} onLogout={onLogout} />
  }

  const handleAddWorkout = (workout: any) => {
    setWorkouts([
      {
        id: workouts.length + 1,
        ...workout,
        date: new Date(),
      },
      ...workouts,
    ])
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/fitconnect-logo.png" alt="FitConnect Logo" width={50} height={50} className="drop-shadow-md" />
            <div>
              <h1 className="text-xl font-bold text-foreground">FitConnect</h1>
              <p className="text-xs text-muted-foreground">Welcome, {user.name}</p>
            </div>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-border text-foreground hover:bg-muted bg-transparent"
          >
            Sign Out
          </Button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 flex gap-8 overflow-x-auto">
          {(["overview", "log", "progress", "goals", "achievements", "avatar", "family", "community"] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-medium text-sm transition-colors border-b-2 whitespace-nowrap ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "achievements"
                  ? "Achievements"
                  : tab === "avatar"
                    ? "Avatar"
                    : tab === "family"
                      ? "Family"
                      : tab === "community"
                        ? "Community"
                        : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <UserStats workouts={workouts} />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard label="Total Workouts" value={workouts.length} icon="🏋️" />
              <StatCard label="Total Calories" value={workouts.reduce((sum, w) => sum + w.calories, 0)} icon="🔥" />
              <StatCard
                label="Total Distance"
                value={workouts.reduce((sum, w) => sum + w.distance, 0).toFixed(1)}
                unit="km"
                icon="🏃"
              />
              <StatCard
                label="Avg Duration"
                value={Math.round(workouts.reduce((sum, w) => sum + w.duration, 0) / workouts.length)}
                unit="min"
                icon="⏱️"
              />
            </div>
            <WorkoutList workouts={workouts} />
          </div>
        )}

        {activeTab === "log" && <WorkoutForm onAddWorkout={handleAddWorkout} />}

        {activeTab === "progress" && <ProgressChart workouts={workouts} />}

        {activeTab === "goals" && <GoalTracker />}

        {activeTab === "achievements" && (
          <div className="space-y-6">
            <Achievements workouts={workouts} />
            <Leaderboard userName={user.name} workouts={workouts} />
          </div>
        )}

        {activeTab === "avatar" && (
          <AvatarSystem currentAvatar={userAvatar} onAvatarChange={setUserAvatar} userLevel={userLevel} />
        )}

        {activeTab === "family" && (
          <div className="space-y-6">
            <FamilyChallenges userName={user.name} userMode={user.mode} />
            <ProgressSharing currentUser={user.name} />
          </div>
        )}

        {activeTab === "community" && <CommunityHub userName={user.name} userAvatar={userAvatar.head} />}
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  unit,
  icon,
}: {
  label: string
  value: string | number
  unit?: string
  icon: string
}) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-foreground mt-2">
              {value}
              {unit && <span className="text-sm ml-1">{unit}</span>}
            </p>
          </div>
          <span className="text-3xl">{icon}</span>
        </div>
      </CardContent>
    </Card>
  )
}
