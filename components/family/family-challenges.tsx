"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface FamilyChallenge {
  id: string
  name: string
  description: string
  goal: number
  goalType: "workouts" | "calories" | "minutes" | "steps"
  participants: FamilyMember[]
  startDate: Date
  endDate: Date
  reward: string
  status: "active" | "completed"
}

interface FamilyMember {
  id: string
  name: string
  mode: "children" | "senior" | "standard"
  progress: number
  avatar: string
}

interface FamilyChallengesProps {
  userName: string
  userMode: "children" | "senior" | "standard"
}

export function FamilyChallenges({ userName, userMode }: FamilyChallengesProps) {
  const [challenges, setChallenges] = useState<FamilyChallenge[]>([
    {
      id: "challenge-1",
      name: "Family Fitness Week",
      description: "Complete 5 workouts as a family this week",
      goal: 5,
      goalType: "workouts",
      participants: [
        { id: "1", name: "Mom", mode: "standard", progress: 3, avatar: "👩" },
        { id: "2", name: "Dad", mode: "standard", progress: 4, avatar: "👨" },
        { id: "3", name: "Tommy", mode: "children", progress: 2, avatar: "👦" },
        { id: "4", name: "Grandma", mode: "senior", progress: 2, avatar: "👵" },
      ],
      startDate: new Date(Date.now() - 86400000),
      endDate: new Date(Date.now() + 432000000),
      reward: "Family Movie Night",
      status: "active",
    },
    {
      id: "challenge-2",
      name: "10,000 Steps Challenge",
      description: "Each family member walks 10,000 steps",
      goal: 10000,
      goalType: "steps",
      participants: [
        { id: "1", name: "Mom", mode: "standard", progress: 8500, avatar: "👩" },
        { id: "2", name: "Dad", mode: "standard", progress: 9200, avatar: "👨" },
        { id: "3", name: "Tommy", mode: "children", progress: 7800, avatar: "👦" },
      ],
      startDate: new Date(Date.now() - 172800000),
      endDate: new Date(Date.now() + 259200000),
      reward: "Ice Cream Outing",
      status: "active",
    },
  ])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newChallenge, setNewChallenge] = useState({
    name: "",
    description: "",
    goal: "",
    goalType: "workouts" as const,
  })

  const handleCreateChallenge = () => {
    if (newChallenge.name && newChallenge.description && newChallenge.goal) {
      const challenge: FamilyChallenge = {
        id: `challenge-${Date.now()}`,
        name: newChallenge.name,
        description: newChallenge.description,
        goal: Number.parseInt(newChallenge.goal),
        goalType: newChallenge.goalType,
        participants: [
          {
            id: "current",
            name: userName,
            mode: userMode,
            progress: 0,
            avatar: "👤",
          },
        ],
        startDate: new Date(),
        endDate: new Date(Date.now() + 604800000),
        reward: "TBD",
        status: "active",
      }
      setChallenges([...challenges, challenge])
      setNewChallenge({ name: "", description: "", goal: "", goalType: "workouts" })
      setShowCreateForm(false)
    }
  }

  const getProgressPercentage = (challenge: FamilyChallenge) => {
    const avgProgress = challenge.participants.reduce((sum, p) => sum + p.progress, 0) / challenge.participants.length
    return Math.min(100, (avgProgress / challenge.goal) * 100)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Family Challenges</h2>
          <p className="text-muted-foreground">Connect with family and achieve goals together</p>
        </div>
        <Button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
        >
          Create Challenge
        </Button>
      </div>

      {/* Create Challenge Form */}
      {showCreateForm && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Create New Family Challenge</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Challenge Name</label>
              <Input
                placeholder="e.g., Summer Fitness Challenge"
                value={newChallenge.name}
                onChange={(e) => setNewChallenge({ ...newChallenge, name: e.target.value })}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Description</label>
              <Input
                placeholder="What's the challenge about?"
                value={newChallenge.description}
                onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Goal</label>
                <Input
                  type="number"
                  placeholder="e.g., 5"
                  value={newChallenge.goal}
                  onChange={(e) => setNewChallenge({ ...newChallenge, goal: e.target.value })}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Goal Type</label>
                <select
                  value={newChallenge.goalType}
                  onChange={(e) =>
                    setNewChallenge({
                      ...newChallenge,
                      goalType: e.target.value as "workouts" | "calories" | "minutes" | "steps",
                    })
                  }
                  className="w-full px-3 py-2 bg-input border border-border text-foreground rounded-lg"
                >
                  <option value="workouts">Workouts</option>
                  <option value="calories">Calories</option>
                  <option value="minutes">Minutes</option>
                  <option value="steps">Steps</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleCreateChallenge}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Create Challenge
              </Button>
              <Button
                onClick={() => setShowCreateForm(false)}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Challenges */}
      <div className="space-y-4">
        {challenges
          .filter((c) => c.status === "active")
          .map((challenge) => (
            <Card key={challenge.id} className="border-border bg-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-foreground">{challenge.name}</CardTitle>
                    <CardDescription className="text-muted-foreground">{challenge.description}</CardDescription>
                  </div>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">Active</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Family Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(getProgressPercentage(challenge))}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all"
                      style={{ width: `${getProgressPercentage(challenge)}%` }}
                    />
                  </div>
                </div>

                {/* Participants */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Participants</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {challenge.participants.map((participant) => (
                      <div key={participant.id} className="p-3 bg-muted rounded-lg text-center">
                        <div className="text-3xl mb-2">{participant.avatar}</div>
                        <p className="text-sm font-semibold text-foreground">{participant.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {participant.progress}/{challenge.goal}
                        </p>
                        <div className="mt-2 bg-background rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-primary h-full"
                            style={{ width: `${(participant.progress / challenge.goal) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reward */}
                <div className="p-3 bg-primary/10 rounded-lg">
                  <p className="text-sm text-muted-foreground">Reward</p>
                  <p className="text-lg font-semibold text-primary">{challenge.reward}</p>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
}
