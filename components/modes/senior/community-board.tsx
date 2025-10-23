"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Message {
  id: string
  author: string
  content: string
  timestamp: Date
  likes: number
}

interface CommunityBoardProps {
  userName: string
}

export function CommunityBoard({ userName }: CommunityBoardProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      author: "Margaret",
      content: "Just completed my morning walk! Feeling great today.",
      timestamp: new Date(Date.now() - 3600000),
      likes: 5,
    },
    {
      id: "2",
      author: "Robert",
      content: "Chair yoga really helped my back pain. Highly recommend!",
      timestamp: new Date(Date.now() - 7200000),
      likes: 8,
    },
    {
      id: "3",
      author: "Dorothy",
      content: "30-day walking streak! Who else is keeping up with their goals?",
      timestamp: new Date(Date.now() - 10800000),
      likes: 12,
    },
  ])
  const [newMessage, setNewMessage] = useState("")

  const handlePostMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        {
          id: Date.now().toString(),
          author: userName,
          content: newMessage,
          timestamp: new Date(),
          likes: 0,
        },
        ...messages,
      ])
      setNewMessage("")
    }
  }

  const handleLike = (id: string) => {
    setMessages(messages.map((msg) => (msg.id === id ? { ...msg, likes: msg.likes + 1 } : msg)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Community Board</h2>
        <p className="text-muted-foreground">Share your progress and encourage others</p>
      </div>

      {/* Post Message */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Share Your Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            placeholder="What's on your mind?"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="bg-input border-border text-foreground placeholder:text-muted-foreground"
          />
          <Button
            onClick={handlePostMessage}
            disabled={!newMessage.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold disabled:opacity-50"
          >
            Post Message
          </Button>
        </CardContent>
      </Card>

      {/* Messages */}
      <div className="space-y-4">
        {messages.map((message) => (
          <Card key={message.id} className="border-border bg-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-foreground">{message.author}</CardTitle>
                  <CardDescription className="text-muted-foreground text-sm">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-foreground">{message.content}</p>
              <Button
                onClick={() => handleLike(message.id)}
                variant="outline"
                className="border-border text-foreground hover:bg-muted"
              >
                👍 {message.likes}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
