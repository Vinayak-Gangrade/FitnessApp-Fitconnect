"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MiniGames } from "./mini-games"
import { AvatarCustomizer } from "./avatar-customizer"

interface ChildrenDashboardProps {
  userName: string
  onLogout: () => void
}

interface Avatar {
  head: string
  body: string
  accessories: string[]
  color: string
}

export function ChildrenDashboard({ userName, onLogout }: ChildrenDashboardProps) {
  const [activeTab, setActiveTab] = useState<"games" | "avatar" | "badges">("games")
  const [avatar, setAvatar] = useState<Avatar>({
    head: "😊",
    body: "👕",
    accessories: ["👒"],
    color: "#FF6B6B",
  })
  const [completedGames, setCompletedGames] = useState(0)
  const [totalCalories, setTotalCalories] = useState(0)

  const handleGameComplete = (game: any, completed: boolean) => {
    if (completed) {
      setCompletedGames(completedGames + 1)
      setTotalCalories(totalCalories + game.caloriesBurned)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-5xl">{avatar.head}</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">FitConnect Kids</h1>
              <p className="text-sm text-gray-600">Welcome, {userName}!</p>
            </div>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-transparent"
          >
            Sign Out
          </Button>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm font-medium">Games Completed</p>
                <p className="text-4xl font-bold text-purple-600 mt-2">{completedGames}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm font-medium">Calories Burned</p>
                <p className="text-4xl font-bold text-pink-600 mt-2">{totalCalories}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm font-medium">Streak</p>
                <p className="text-4xl font-bold text-blue-600 mt-2">3 days</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-6 bg-white rounded-lg p-2 shadow-sm">
          {(["games", "avatar", "badges"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                activeTab === tab ? "bg-purple-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab === "games" && "🎮 Games"}
              {tab === "avatar" && "👤 Avatar"}
              {tab === "badges" && "🏆 Badges"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === "games" && <MiniGames onGameComplete={handleGameComplete} />}
          {activeTab === "avatar" && <AvatarCustomizer onAvatarChange={setAvatar} />}
          {activeTab === "badges" && (
            <div className="text-center py-12">
              <p className="text-4xl mb-4">🏆</p>
              <p className="text-gray-600">Complete more games to unlock badges!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
