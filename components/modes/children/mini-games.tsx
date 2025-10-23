"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface MiniGame {
  id: string
  name: string
  description: string
  icon: string
  challenge: string
  duration: number
  caloriesBurned: number
}

const MINI_GAMES: MiniGame[] = [
  {
    id: "jumping-jacks",
    name: "Jumping Jack Challenge",
    description: "Do as many jumping jacks as you can!",
    icon: "🦘",
    challenge: "Complete 20 jumping jacks",
    duration: 1,
    caloriesBurned: 15,
  },
  {
    id: "dance-party",
    name: "Dance Party",
    description: "Dance to the beat for 2 minutes",
    icon: "💃",
    challenge: "Dance for 2 minutes",
    duration: 2,
    caloriesBurned: 25,
  },
  {
    id: "running-race",
    name: "Running Race",
    description: "Run in place as fast as you can",
    icon: "🏃",
    challenge: "Run in place for 1 minute",
    duration: 1,
    caloriesBurned: 20,
  },
  {
    id: "stretching-time",
    name: "Stretching Time",
    description: "Gentle stretches to improve flexibility",
    icon: "🧘",
    challenge: "Complete 5 different stretches",
    duration: 3,
    caloriesBurned: 10,
  },
  {
    id: "plank-challenge",
    name: "Plank Challenge",
    description: "Hold a plank position",
    icon: "💪",
    challenge: "Hold a plank for 30 seconds",
    duration: 1,
    caloriesBurned: 12,
  },
  {
    id: "hopscotch",
    name: "Hopscotch",
    description: "Jump and hop like you're playing hopscotch",
    icon: "🎯",
    challenge: "Complete 3 rounds of hopscotch",
    duration: 2,
    caloriesBurned: 18,
  },
]

interface MiniGamesProps {
  onGameComplete: (game: MiniGame, completed: boolean) => void
}

export function MiniGames({ onGameComplete }: MiniGamesProps) {
  const [selectedGame, setSelectedGame] = useState<MiniGame | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [completedGames, setCompletedGames] = useState<string[]>([])

  const startGame = (game: MiniGame) => {
    setSelectedGame(game)
    setIsPlaying(true)
    setTimeLeft(game.duration * 60)
  }

  const completeGame = () => {
    if (selectedGame) {
      setCompletedGames([...completedGames, selectedGame.id])
      onGameComplete(selectedGame, true)
      setIsPlaying(false)
      setSelectedGame(null)
    }
  }

  const skipGame = () => {
    if (selectedGame) {
      onGameComplete(selectedGame, false)
      setIsPlaying(false)
      setSelectedGame(null)
    }
  }

  if (isPlaying && selectedGame) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 bg-white shadow-2xl">
          <CardContent className="pt-8 text-center space-y-6">
            <div className="text-8xl">{selectedGame.icon}</div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedGame.name}</h2>
              <p className="text-gray-600">{selectedGame.challenge}</p>
            </div>
            <div className="text-5xl font-bold text-purple-600">{Math.ceil(timeLeft / 60)}</div>
            <p className="text-sm text-gray-500">seconds remaining</p>
            <div className="flex gap-3">
              <Button
                onClick={completeGame}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3"
              >
                I Did It!
              </Button>
              <Button
                onClick={skipGame}
                variant="outline"
                className="flex-1 border-gray-300 text-gray-700 font-bold py-3 bg-transparent"
              >
                Skip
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
        <h2 className="text-2xl font-bold text-foreground mb-2">Mini Games</h2>
        <p className="text-muted-foreground">Complete fun challenges and earn rewards!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MINI_GAMES.map((game) => (
          <Card
            key={game.id}
            className={`border-2 cursor-pointer transition-all hover:border-primary ${
              completedGames.includes(game.id) ? "border-green-500 bg-green-50" : "border-border"
            }`}
            onClick={() => startGame(game)}
          >
            <CardHeader>
              <div className="text-5xl mb-3">{game.icon}</div>
              <CardTitle className="text-foreground">{game.name}</CardTitle>
              <CardDescription className="text-muted-foreground">{game.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-semibold text-foreground">{game.duration} min</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Calories:</span>
                <span className="font-semibold text-foreground">{game.caloriesBurned} cal</span>
              </div>
              {completedGames.includes(game.id) && (
                <div className="text-center text-green-600 font-bold">Completed!</div>
              )}
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Play Now</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
