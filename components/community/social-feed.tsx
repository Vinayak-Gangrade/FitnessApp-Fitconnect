"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Post {
  id: string
  author: string
  avatar: string
  mode: "children" | "senior" | "standard"
  content: string
  timestamp: Date
  likes: number
  comments: Comment[]
  image?: string
}

interface Comment {
  id: string
  author: string
  content: string
  timestamp: Date
}

interface SocialFeedProps {
  userName: string
  userAvatar: string
}

export function SocialFeed({ userName, userAvatar }: SocialFeedProps) {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "Sarah",
      avatar: "👩",
      mode: "standard",
      content: "Just completed my 50th workout! Feeling amazing and so proud of my progress!",
      timestamp: new Date(Date.now() - 3600000),
      likes: 24,
      comments: [
        {
          id: "c1",
          author: "Mike",
          content: "That's incredible! Keep it up!",
          timestamp: new Date(Date.now() - 1800000),
        },
      ],
    },
    {
      id: "2",
      author: "Tommy",
      avatar: "👦",
      mode: "children",
      content: "I beat my high score in the dance party game! 🎮",
      timestamp: new Date(Date.now() - 7200000),
      likes: 15,
      comments: [],
    },
    {
      id: "3",
      author: "Margaret",
      avatar: "👵",
      mode: "senior",
      content: "Chair yoga really helped my back pain today. Feeling so much better!",
      timestamp: new Date(Date.now() - 10800000),
      likes: 18,
      comments: [
        {
          id: "c2",
          author: "Dorothy",
          content: "I'm so glad! I'll try it tomorrow.",
          timestamp: new Date(Date.now() - 9000000),
        },
      ],
    },
  ])
  const [newPost, setNewPost] = useState("")
  const [likedPosts, setLikedPosts] = useState<string[]>([])

  const handlePostCreate = () => {
    if (newPost.trim()) {
      const post: Post = {
        id: `post-${Date.now()}`,
        author: userName,
        avatar: userAvatar,
        mode: "standard",
        content: newPost,
        timestamp: new Date(),
        likes: 0,
        comments: [],
      }
      setPosts([post, ...posts])
      setNewPost("")
    }
  }

  const handleLike = (postId: string) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId))
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes - 1 } : p)))
    } else {
      setLikedPosts([...likedPosts, postId])
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)))
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Community Feed</h2>
        <p className="text-muted-foreground">Share your fitness journey and inspire others</p>
      </div>

      {/* Create Post */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Share Your Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <div className="text-3xl">{userAvatar}</div>
            <Input
              placeholder="What's your fitness win today?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="flex-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button
              onClick={handlePostCreate}
              disabled={!newPost.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold disabled:opacity-50"
            >
              Post
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="border-border bg-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{post.avatar}</div>
                  <div>
                    <CardTitle className="text-foreground">{post.author}</CardTitle>
                    <CardDescription className="text-muted-foreground text-xs">
                      {post.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {" • "}
                      {post.mode === "children" && "Kids Mode"}
                      {post.mode === "senior" && "Senior Mode"}
                      {post.mode === "standard" && "Standard Mode"}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground">{post.content}</p>

              {/* Engagement */}
              <div className="flex gap-4 pt-3 border-t border-border">
                <Button
                  onClick={() => handleLike(post.id)}
                  variant="ghost"
                  className={`flex-1 ${
                    likedPosts.includes(post.id) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  👍 {post.likes}
                </Button>
                <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-foreground">
                  💬 {post.comments.length}
                </Button>
                <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-foreground">
                  🔗 Share
                </Button>
              </div>

              {/* Comments */}
              {post.comments.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-border">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="p-2 bg-muted rounded-lg">
                      <p className="text-sm font-semibold text-foreground">{comment.author}</p>
                      <p className="text-sm text-muted-foreground">{comment.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
