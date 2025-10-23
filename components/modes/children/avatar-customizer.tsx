"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Avatar {
  head: string
  body: string
  accessories: string[]
  color: string
}

const AVATAR_PARTS = {
  heads: ["😊", "😎", "🤩", "😄", "🥳"],
  bodies: ["👕", "👔", "🦸", "🧗", "🏃"],
  accessories: ["👒", "🎩", "👑", "🕶️", "🎧"],
  colors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8"],
}

interface AvatarCustomizerProps {
  onAvatarChange: (avatar: Avatar) => void
}

export function AvatarCustomizer({ onAvatarChange }: AvatarCustomizerProps) {
  const [avatar, setAvatar] = useState<Avatar>({
    head: AVATAR_PARTS.heads[0],
    body: AVATAR_PARTS.bodies[0],
    accessories: [AVATAR_PARTS.accessories[0]],
    color: AVATAR_PARTS.colors[0],
  })

  const updateAvatar = (part: keyof Avatar, value: any) => {
    const newAvatar = { ...avatar, [part]: value }
    setAvatar(newAvatar)
    onAvatarChange(newAvatar)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Customize Your Avatar</h2>
        <p className="text-muted-foreground">Create your unique fitness buddy!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Avatar Preview */}
        <Card className="border-border bg-card flex items-center justify-center min-h-96">
          <CardContent className="text-center space-y-4">
            <div className="text-9xl p-8 rounded-full inline-block" style={{ backgroundColor: avatar.color + "20" }}>
              <div className="flex flex-col items-center gap-2">
                <span>{avatar.head}</span>
                <span>{avatar.body}</span>
                <div className="flex gap-2">
                  {avatar.accessories.map((acc, i) => (
                    <span key={i}>{acc}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-foreground font-semibold">Your Avatar</p>
          </CardContent>
        </Card>

        {/* Customization Options */}
        <div className="space-y-4">
          {/* Head Selection */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Head</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {AVATAR_PARTS.heads.map((head) => (
                  <button
                    key={head}
                    onClick={() => updateAvatar("head", head)}
                    className={`p-3 rounded-lg border-2 text-2xl transition-all ${
                      avatar.head === head ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                    }`}
                  >
                    {head}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Body Selection */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Body</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {AVATAR_PARTS.bodies.map((body) => (
                  <button
                    key={body}
                    onClick={() => updateAvatar("body", body)}
                    className={`p-3 rounded-lg border-2 text-2xl transition-all ${
                      avatar.body === body ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                    }`}
                  >
                    {body}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Color Selection */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Color</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {AVATAR_PARTS.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => updateAvatar("color", color)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      avatar.color === color ? "border-foreground" : "border-border"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
