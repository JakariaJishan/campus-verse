"use client"

import { NotificationBell } from "@/components/notification-bell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatDate, formatRelativeTime } from "@/lib/utils"
import {
    Award,
    Calendar,
    LogOut,
    MessageSquare,
    Plus,
    Settings,
    Star,
    Target,
    TrendingUp,
    Trophy,
    Users
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface DashboardStats {
  totalEvents: number
  upcomingEvents: number
  totalPoints: number
  rank: number
  achievements: number
}

interface RecentEvent {
  id: string
  title: string
  date: string
  category: string
  status: string
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt: string
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalEvents: 0,
    upcomingEvents: 0,
    totalPoints: 0,
    rank: 0,
    achievements: 0
  })
  const [recentEvents, setRecentEvents] = useState<RecentEvent[]>([])
  const [achievements, setAchievements] = useState<Achievement[]>([])

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
      return
    }

    if (session) {
      // Simulate loading dashboard data
      setStats({
        totalEvents: 12,
        upcomingEvents: 3,
        totalPoints: 1250,
        rank: 15,
        achievements: 8
      })

      setRecentEvents([
        {
          id: "1",
          title: "Inter-College Hackathon 2024",
          date: "2024-02-15",
          category: "Technical",
          status: "UPCOMING"
        },
        {
          id: "2",
          title: "Cultural Fest - Dance Competition",
          date: "2024-02-10",
          category: "Cultural",
          status: "COMPLETED"
        },
        {
          id: "3",
          title: "Sports Tournament - Football",
          date: "2024-02-08",
          category: "Sports",
          status: "COMPLETED"
        }
      ])

      setAchievements([
        {
          id: "1",
          title: "First Victory",
          description: "Won your first competition",
          icon: "🏆",
          unlockedAt: "2024-01-15"
        },
        {
          id: "2",
          title: "Team Player",
          description: "Participated in 5 team events",
          icon: "👥",
          unlockedAt: "2024-01-20"
        },
        {
          id: "3",
          title: "Rising Star",
          description: "Earned 1000+ points",
          icon: "⭐",
          unlockedAt: "2024-02-01"
        }
      ])
    }
  }, [session, status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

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
              <NotificationBell />
              <Link href="/settings">
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="ghost" onClick={() => router.push("/api/auth/signout")}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {session.user.name}!
          </h1>
          <p className="text-gray-600">
            Ready to compete and showcase your talent? Here's what's happening in your campus.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Events</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalEvents}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.upcomingEvents}</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Points</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalPoints}</p>
                </div>
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rank</p>
                  <p className="text-2xl font-bold text-gray-900">#{stats.rank}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Achievements</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.achievements}</p>
                </div>
                <Award className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="competitions">Competitions</TabsTrigger>
            <TabsTrigger value="clubs">Clubs</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Events */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Events</CardTitle>
                      <CardDescription>Your latest event activities</CardDescription>
                    </div>
                    <Link href="/events">
                      <Button variant="outline" size="sm">
                        View All
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-gray-600">{formatDate(new Date(event.date))}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{event.category}</Badge>
                          <Badge 
                            variant={event.status === "UPCOMING" ? "default" : "secondary"}
                          >
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Get started with these actions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/events/create">
                      <Button className="w-full h-20 flex flex-col items-center justify-center">
                        <Plus className="h-6 w-6 mb-2" />
                        Create Event
                      </Button>
                    </Link>
                    <Link href="/competitions">
                      <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                        <Trophy className="h-6 w-6 mb-2" />
                        Join Competition
                      </Button>
                    </Link>
                    <Link href="/clubs">
                      <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                        <Users className="h-6 w-6 mb-2" />
                        Explore Clubs
                      </Button>
                    </Link>
                    <Link href="/messages">
                      <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center">
                        <MessageSquare className="h-6 w-6 mb-2" />
                        Messages
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
                <CardDescription>Your latest accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="p-4 border rounded-lg text-center">
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <h4 className="font-medium mb-1">{achievement.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                      <p className="text-xs text-gray-500">
                        {formatRelativeTime(new Date(achievement.unlockedAt))}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Events</CardTitle>
                    <CardDescription>Manage your event participation</CardDescription>
                  </div>
                  <Link href="/events/create">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Event
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Event management features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="competitions">
            <Card>
              <CardHeader>
                <CardTitle>Competitions</CardTitle>
                <CardDescription>Join and track your competitions</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Competition features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clubs">
            <Card>
              <CardHeader>
                <CardTitle>Clubs</CardTitle>
                <CardDescription>Explore and join clubs</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Club features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Your accomplishments and badges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="p-4 border rounded-lg text-center">
                      <div className="text-4xl mb-3">{achievement.icon}</div>
                      <h4 className="font-medium mb-2">{achievement.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                      <p className="text-xs text-gray-500">
                        Unlocked {formatRelativeTime(new Date(achievement.unlockedAt))}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
