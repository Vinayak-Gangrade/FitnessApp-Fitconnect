"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export interface UserAvatar {
  id: string
  name: string
  head: string
  body: string
  accessories: string[]
  color: string
  outfit: string
  level: number
  unlockedItems: string[]
}

const AVATAR_CUSTOMIZATION = {
  heads: [
    { id: "head-1", emoji: "😊", name: "Happy", unlockLevel: 0 },
    { id: "head-2", emoji: "😎", name: "Cool", unlockLevel: 0 },
    { id: "head-3", emoji: "🤩", name: "Excited", unlockLevel: 5 },
    { id: "head-4", emoji: "😄", name: "Grinning", unlockLevel: 0 },
    { id: "head-5", emoji: "🥳", name: "Party", unlockLevel: 10 },
    { id: "head-6", emoji: "🧘", name: "Zen", unlockLevel: 15 },
  ],
  bodies: [
    { id: "body-1", emoji: "👕", name: "T-Shirt", unlockLevel: 0 },
    { id: "body-2", emoji: "👔", name: "Suit", unlockLevel: 5 },
    { id: "body-3", emoji: "🦸", name: "Superhero", unlockLevel: 10 },
    { id: "body-4", emoji: "🧗", name: "Climber", unlockLevel: 15 },
    { id: "body-5", emoji: "🏃", name: "Runner", unlockLevel: 0 },
    { id: "body-6", emoji: "🤸", name: "Gymnast", unlockLevel: 20 },
  ],
  accessories: [
    { id: "acc-1", emoji: "👒", name: "Hat", unlockLevel: 0 },
    { id: "acc-2", emoji: "🎩", name: "Top Hat", unlockLevel: 5 },
    { id: "acc-3", emoji: "👑", name: "Crown", unlockLevel: 10 },
    { id: "acc-4", emoji: "🕶️", name: "Sunglasses", unlockLevel: 0 },
    { id: "acc-5", emoji: "🎧", name: "Headphones", unlockLevel: 8 },
    { id: "acc-6", emoji: "🎀", name: "Bow", unlockLevel: 12 },
  ],
  colors: [
    { id: "color-1", hex: "#FF6B6B", name: "Red", unlockLevel: 0 },
    { id: "color-2", hex: "#4ECDC4", name: "Teal", unlockLevel: 0 },
    { id: "color-3", hex: "#45B7D1", name: "Blue", unlockLevel: 0 },
    { id: "color-4", hex: "#FFA07A", name: "Salmon", unlockLevel: 5 },
    { id: "color-5", hex: "#98D8C8", name: "Mint", unlockLevel: 5 },
    { id: "color-6", hex: "#F7DC6F", name: "Gold", unlockLevel: 10 },
  ],
  outfits: [
    { id: "outfit-1", name: "Casual", items: ["👕", "👖"], unlockLevel: 0 },
    { id: "outfit-2", name: "Formal", items: ["👔", "👞"], unlockLevel: 5 },
    { id: "outfit-3", name: "Athletic", items: ["🏃", "👟"], unlockLevel: 10 },
    { id: "outfit-4", name: "Superhero", items: ["🦸", "🦸"], unlockLevel: 15 },
  ],
}

interface AvatarSystemProps {
  currentAvatar: UserAvatar
  onAvatarChange: (avatar: UserAvatar) => void
  userLevel: number
}

export function AvatarSystem({ currentAvatar, onAvatarChange, userLevel }: AvatarSystemProps) {
  const [selectedCategory, setSelectedCategory] = useState<"head" | "body" | "accessories" | "color" | "outfit">("head")

  const isUnlocked = (unlockLevel: number) => userLevel >= unlockLevel

  const handleSelect = (category: string, itemId: string) => {
    const updatedAvatar = { ...currentAvatar }

    if (category === "head") {
      const item = AVATAR_CUSTOMIZATION.heads.find((h) => h.id === itemId)
      if (item && isUnlocked(item.unlockLevel)) {
        updatedAvatar.head = item.emoji
      }
    } else if (category === "body") {
      const item = AVATAR_CUSTOMIZATION.bodies.find((b) => b.id === itemId)
      if (item && isUnlocked(item.unlockLevel)) {
        updatedAvatar.body = item.emoji
      }
    } else if (category === "accessories") {
      const item = AVATAR_CUSTOMIZATION.accessories.find((a) => a.id === itemId)
      if (item && isUnlocked(item.unlockLevel)) {
        updatedAvatar.accessories = [item.emoji]
      }
    } else if (category === "color") {
      const item = AVATAR_CUSTOMIZATION.colors.find((c) => c.id === itemId)
      if (item && isUnlocked(item.unlockLevel)) {
        updatedAvatar.color = item.hex
      }
    }

    onAvatarChange(updatedAvatar)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Avatar Customization</h2>
        <p className="text-muted-foreground">Unlock new items as you level up!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Preview */}
        <Card className="border-border bg-card lg:col-span-1 flex items-center justify-center min-h-96">
          <CardContent className="text-center space-y-4 py-8">
            <div
              className="text-9xl p-8 rounded-full inline-block transition-all"
              style={{ backgroundColor: currentAvatar.color + "20" }}
            >
              <div className="flex flex-col items-center gap-2">
                <span>{currentAvatar.head}</span>
                <span>{currentAvatar.body}</span>
                <div className="flex gap-2">
                  {currentAvatar.accessories.map((acc, i) => (
                    <span key={i}>{acc}</span>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="text-foreground font-semibold text-lg">{currentAvatar.name}</p>
              <p className="text-muted-foreground text-sm">Level {currentAvatar.level}</p>
            </div>
          </CardContent>
        </Card>

        {/* Customization Options */}
        <div className="lg:col-span-2 space-y-4">
          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap">
            {(["head", "body", "accessories", "color", "outfit"] as const).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <Card className="border-border bg-card">
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {selectedCategory === "head" &&
                  AVATAR_CUSTOMIZATION.heads.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect("head", item.id)}
                      disabled={!isUnlocked(item.unlockLevel)}
                      className={`p-3 rounded-lg border-2 transition-all text-3xl ${
                        currentAvatar.head === item.emoji
                          ? "border-primary bg-primary/10"
                          : isUnlocked(item.unlockLevel)
                            ? "border-border hover:border-primary/50 cursor-pointer"
                            : "border-border opacity-50 cursor-not-allowed"
                      }`}
                      title={`${item.name} - Level ${item.unlockLevel}`}
                    >
                      {item.emoji}
                      {!isUnlocked(item.unlockLevel) && (
                        <div className="text-xs text-muted-foreground">Lvl {item.unlockLevel}</div>
                      )}
                    </button>
                  ))}

                {selectedCategory === "body" &&
                  AVATAR_CUSTOMIZATION.bodies.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect("body", item.id)}
                      disabled={!isUnlocked(item.unlockLevel)}
                      className={`p-3 rounded-lg border-2 transition-all text-3xl ${
                        currentAvatar.body === item.emoji
                          ? "border-primary bg-primary/10"
                          : isUnlocked(item.unlockLevel)
                            ? "border-border hover:border-primary/50 cursor-pointer"
                            : "border-border opacity-50 cursor-not-allowed"
                      }`}
                      title={`${item.name} - Level ${item.unlockLevel}`}
                    >
                      {item.emoji}
                      {!isUnlocked(item.unlockLevel) && (
                        <div className="text-xs text-muted-foreground">Lvl {item.unlockLevel}</div>
                      )}
                    </button>
                  ))}

                {selectedCategory === "accessories" &&
                  AVATAR_CUSTOMIZATION.accessories.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect("accessories", item.id)}
                      disabled={!isUnlocked(item.unlockLevel)}
                      className={`p-3 rounded-lg border-2 transition-all text-3xl ${
                        currentAvatar.accessories.includes(item.emoji)
                          ? "border-primary bg-primary/10"
                          : isUnlocked(item.unlockLevel)
                            ? "border-border hover:border-primary/50 cursor-pointer"
                            : "border-border opacity-50 cursor-not-allowed"
                      }`}
                      title={`${item.name} - Level ${item.unlockLevel}`}
                    >
                      {item.emoji}
                      {!isUnlocked(item.unlockLevel) && (
                        <div className="text-xs text-muted-foreground">Lvl {item.unlockLevel}</div>
                      )}
                    </button>
                  ))}

                {selectedCategory === "color" &&
                  AVATAR_CUSTOMIZATION.colors.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect("color", item.id)}
                      disabled={!isUnlocked(item.unlockLevel)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        currentAvatar.color === item.hex
                          ? "border-foreground"
                          : isUnlocked(item.unlockLevel)
                            ? "border-border hover:border-foreground/50 cursor-pointer"
                            : "border-border opacity-50 cursor-not-allowed"
                      }`}
                      style={{ backgroundColor: item.hex }}
                      title={`${item.name} - Level ${item.unlockLevel}`}
                    />
                  ))}

                {selectedCategory === "outfit" &&
                  AVATAR_CUSTOMIZATION.outfits.map((item) => (
                    <Card key={item.id} className="border-border bg-muted">
                      <CardContent className="pt-4 text-center">
                        <p className="font-semibold text-foreground text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Level {item.unlockLevel}</p>
                        <div className="text-2xl mt-2">{item.items.join("")}</div>
                        <Button
                          disabled={!isUnlocked(item.unlockLevel)}
                          className="w-full mt-2 text-xs"
                          variant={isUnlocked(item.unlockLevel) ? "default" : "outline"}
                        >
                          {isUnlocked(item.unlockLevel) ? "Select" : "Locked"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Level Info */}
          <Card className="border-border bg-muted">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                You are currently Level {userLevel}. Unlock new avatar items by leveling up!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
