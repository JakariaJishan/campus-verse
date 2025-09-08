"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatRelativeTime } from "@/lib/utils"
import {
    Award,
    Crown,
    Flame,
    Shield,
    Star,
    Target,
    TrendingUp,
    Trophy,
    Zap
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  points: number
  category: string
  unlockedAt?: string
  progress?: number
  maxProgress?: number
  isUnlocked: boolean
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface UserStats {
  totalPoints: number
  totalAchievements: number
  rank: number
  level: number
  nextLevelPoints: number
  currentLevelPoints: number
}

export default function AchievementsPage() {
  const { data: session } = useSession()
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [userStats, setUserStats] = useState<UserStats>({
    totalPoints: 0,
    totalAchievements: 0,
    rank: 0,
    level: 0,
    nextLevelPoints: 0,
    currentLevelPoints: 0
  })
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    // Simulate loading achievements
    const mockAchievements: Achievement[] = [
      {
        id: "1",
        title: "First Victory",
        description: "Win your first competition",
        icon: "🏆",
        points: 100,
        category: "Competition",
        unlockedAt: "2024-01-15T10:30:00Z",
        isUnlocked: true,
        rarity: "common"
      },
      {
        id: "2",
        title: "Team Player",
        description: "Participate in 5 team events",
        icon: "👥",
        points: 150,
        category: "Participation",
        unlockedAt: "2024-01-20T14:15:00Z",
        isUnlocked: true,
        rarity: "common"
      },
      {
        id: "3",
        title: "Rising Star",
        description: "Earn 1000+ points",
        icon: "⭐",
        points: 200,
        category: "Points",
        unlockedAt: "2024-02-01T09:45:00Z",
        isUnlocked: true,
        rarity: "rare"
      },
      {
        id: "4",
        title: "Event Organizer",
        description: "Create and host 3 successful events",
        icon: "🎯",
        points: 300,
        category: "Organization",
        progress: 2,
        maxProgress: 3,
        isUnlocked: false,
        rarity: "epic"
      },
      {
        id: "5",
        title: "Champion",
        description: "Win 10 competitions",
        icon: "👑",
        points: 500,
        category: "Competition",
        progress: 3,
        maxProgress: 10,
        isUnlocked: false,
        rarity: "legendary"
      },
      {
        id: "6",
        title: "Social Butterfly",
        description: "Connect with 50+ students",
        icon: "🦋",
        points: 100,
        category: "Social",
        progress: 23,
        maxProgress: 50,
        isUnlocked: false,
        rarity: "common"
      },
      {
        id: "7",
        title: "Tech Guru",
        description: "Win 5 technical competitions",
        icon: "💻",
        points: 400,
        category: "Technical",
        progress: 2,
        maxProgress: 5,
        isUnlocked: false,
        rarity: "epic"
      },
      {
        id: "8",
        title: "Cultural Ambassador",
        description: "Participate in 10 cultural events",
        icon: "🎭",
        points: 250,
        category: "Cultural",
        progress: 7,
        maxProgress: 10,
        isUnlocked: false,
        rarity: "rare"
      },
      {
        id: "9",
        title: "Sports Legend",
        description: "Win 5 sports competitions",
        icon: "⚽",
        points: 350,
        category: "Sports",
        progress: 1,
        maxProgress: 5,
        isUnlocked: false,
        rarity: "epic"
      },
      {
        id: "10",
        title: "Academic Excellence",
        description: "Win 3 academic competitions",
        icon: "📚",
        points: 200,
        category: "Academic",
        progress: 1,
        maxProgress: 3,
        isUnlocked: false,
        rarity: "rare"
      }
    ]

    const mockUserStats: UserStats = {
      totalPoints: 1250,
      totalAchievements: 3,
      rank: 15,
      level: 5,
      nextLevelPoints: 1500,
      currentLevelPoints: 1250
    }

    setTimeout(() => {
      setAchievements(mockAchievements)
      setUserStats(mockUserStats)
    }, 1000)
  }, [])

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800"
      case "rare":
        return "bg-blue-100 text-blue-800"
      case "epic":
        return "bg-purple-100 text-purple-800"
      case "legendary":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case "common":
        return <Shield className="h-4 w-4" />
      case "rare":
        return <Star className="h-4 w-4" />
      case "epic":
        return <Crown className="h-4 w-4" />
      case "legendary":
        return <Flame className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const categories = ["all", "Competition", "Participation", "Points", "Organization", "Social", "Technical", "Cultural", "Sports", "Academic"]
  const filteredAchievements = selectedCategory === "all" 
    ? achievements 
    : achievements.filter(achievement => achievement.category === selectedCategory)

  const unlockedAchievements = achievements.filter(a => a.isUnlocked)
  const lockedAchievements = achievements.filter(a => !a.isUnlocked)

  const progressPercentage = (userStats.currentLevelPoints / userStats.nextLevelPoints) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">CampusVerse</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/competitions">
                <Button variant="ghost">Competitions</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h1>
          <p className="text-gray-600">
            Track your progress and unlock amazing achievements as you compete and grow.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Points</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.totalPoints.toLocaleString()}</p>
                </div>
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Achievements</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.totalAchievements}</p>
                </div>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Level</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.level}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rank</p>
                  <p className="text-2xl font-bold text-gray-900">#{userStats.rank}</p>
                </div>
                <Trophy className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Level Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Level Progress</CardTitle>
            <CardDescription>
              You're level {userStats.level}. Earn {userStats.nextLevelPoints - userStats.currentLevelPoints} more points to reach level {userStats.level + 1}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Level {userStats.level}</span>
                <span>Level {userStats.level + 1}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{userStats.currentLevelPoints} points</span>
                <span>{userStats.nextLevelPoints} points</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">All Achievements</TabsTrigger>
              <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
              <TabsTrigger value="locked">Locked</TabsTrigger>
            </TabsList>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Filter by category:</span>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement) => (
                <Card key={achievement.id} className={`card-hover ${achievement.isUnlocked ? '' : 'opacity-75'}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`text-3xl ${achievement.isUnlocked ? '' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {getRarityIcon(achievement.rarity)}
                              <span className="ml-1 capitalize">{achievement.rarity}</span>
                            </Badge>
                            <Badge variant="outline">{achievement.points} pts</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="mt-2">
                      {achievement.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {achievement.isUnlocked ? (
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-green-600">
                          <Zap className="h-4 w-4 mr-1" />
                          Unlocked {achievement.unlockedAt && formatRelativeTime(new Date(achievement.unlockedAt))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <Target className="h-4 w-4 mr-1" />
                          Progress: {achievement.progress || 0}/{achievement.maxProgress || 1}
                        </div>
                        {achievement.maxProgress && (
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${((achievement.progress || 0) / achievement.maxProgress) * 100}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="unlocked" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {unlockedAchievements.filter(a => selectedCategory === "all" || a.category === selectedCategory).map((achievement) => (
                <Card key={achievement.id} className="card-hover border-green-200 bg-green-50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl">
                          {achievement.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {getRarityIcon(achievement.rarity)}
                              <span className="ml-1 capitalize">{achievement.rarity}</span>
                            </Badge>
                            <Badge variant="outline">{achievement.points} pts</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="mt-2">
                      {achievement.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-green-600">
                      <Zap className="h-4 w-4 mr-1" />
                      Unlocked {achievement.unlockedAt && formatRelativeTime(new Date(achievement.unlockedAt))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="locked" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lockedAchievements.filter(a => selectedCategory === "all" || a.category === selectedCategory).map((achievement) => (
                <Card key={achievement.id} className="card-hover opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl grayscale">
                          {achievement.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {getRarityIcon(achievement.rarity)}
                              <span className="ml-1 capitalize">{achievement.rarity}</span>
                            </Badge>
                            <Badge variant="outline">{achievement.points} pts</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="mt-2">
                      {achievement.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Target className="h-4 w-4 mr-1" />
                        Progress: {achievement.progress || 0}/{achievement.maxProgress || 1}
                      </div>
                      {achievement.maxProgress && (
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((achievement.progress || 0) / achievement.maxProgress) * 100}%` }}
                          ></div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
