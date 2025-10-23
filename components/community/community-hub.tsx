"use client"

import { useState } from "react"
import { SocialFeed } from "./social-feed"
import { Leaderboards } from "./leaderboards"

interface CommunityHubProps {
  userName: string
  userAvatar: string
}

export function CommunityHub({ userName, userAvatar }: CommunityHubProps) {
  const [activeTab, setActiveTab] = useState<"feed" | "leaderboards">("feed")

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2">
        {(["feed", "leaderboards"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {tab === "feed" ? "Social Feed" : "Leaderboards"}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "feed" && <SocialFeed userName={userName} userAvatar={userAvatar} />}
      {activeTab === "leaderboards" && <Leaderboards userName={userName} />}
    </div>
  )
}
