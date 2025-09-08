"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatDate, formatDateTime } from "@/lib/utils"
import {
    Award,
    Calendar,
    Filter,
    Search,
    TrendingUp,
    Trophy,
    Users
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Competition {
  id: string
  title: string
  description: string
  category: string
  startDate: string
  endDate: string
  maxTeams: number
  currentTeams: number
  status: string
  event: {
    title: string
    college: {
      name: string
    }
  }
  college: {
    name: string
  }
  isRegistered: boolean
  prize: string
}

interface LeaderboardEntry {
  rank: number
  college: {
    name: string
    logo?: string
  }
  points: number
  events: number
  wins: number
}

export default function CompetitionsPage() {
  const { data: session } = useSession()
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [filteredCompetitions, setFilteredCompetitions] = useState<Competition[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading competitions
    const mockCompetitions: Competition[] = [
      {
        id: "1",
        title: "Inter-College Hackathon Championship",
        description: "The ultimate coding competition where teams from different colleges compete to build innovative solutions.",
        category: "Technical",
        startDate: "2024-02-15T09:00:00Z",
        endDate: "2024-02-17T18:00:00Z",
        maxTeams: 50,
        currentTeams: 32,
        status: "UPCOMING",
        event: {
          title: "Tech Fest 2024",
          college: {
            name: "MIT"
          }
        },
        college: {
          name: "Massachusetts Institute of Technology"
        },
        isRegistered: false,
        prize: "$10,000 + Internship Opportunities"
      },
      {
        id: "2",
        title: "Cultural Dance Battle",
        description: "Showcase your dancing skills in various categories including classical, contemporary, and folk dance.",
        category: "Cultural",
        startDate: "2024-02-10T14:00:00Z",
        endDate: "2024-02-10T20:00:00Z",
        maxTeams: 20,
        currentTeams: 15,
        status: "UPCOMING",
        event: {
          title: "Cultural Fest 2024",
          college: {
            name: "Stanford"
          }
        },
        college: {
          name: "Stanford University"
        },
        isRegistered: true,
        prize: "$5,000 + Performance Opportunities"
      },
      {
        id: "3",
        title: "Football Championship",
        description: "Annual inter-college football tournament with knockout rounds and exciting matches.",
        category: "Sports",
        startDate: "2024-02-08T10:00:00Z",
        endDate: "2024-02-08T16:00:00Z",
        maxTeams: 16,
        currentTeams: 16,
        status: "COMPLETED",
        event: {
          title: "Sports Week 2024",
          college: {
            name: "Harvard"
          }
        },
        college: {
          name: "Harvard University"
        },
        isRegistered: false,
        prize: "Trophy + $3,000"
      },
      {
        id: "4",
        title: "AI Innovation Challenge",
        description: "Build AI-powered solutions for real-world problems in healthcare, education, and sustainability.",
        category: "Technical",
        startDate: "2024-02-20T10:00:00Z",
        endDate: "2024-02-22T18:00:00Z",
        maxTeams: 30,
        currentTeams: 18,
        status: "UPCOMING",
        event: {
          title: "AI Summit 2024",
          college: {
            name: "UC Berkeley"
          }
        },
        college: {
          name: "UC Berkeley"
        },
        isRegistered: false,
        prize: "$7,500 + Research Collaboration"
      },
      {
        id: "5",
        title: "Debate Championship",
        description: "Annual debate competition on current affairs and social issues with expert judges.",
        category: "Academic",
        startDate: "2024-02-12T09:00:00Z",
        endDate: "2024-02-12T17:00:00Z",
        maxTeams: 24,
        currentTeams: 12,
        status: "UPCOMING",
        event: {
          title: "Academic Excellence Week",
          college: {
            name: "Yale"
          }
        },
        college: {
          name: "Yale University"
        },
        isRegistered: false,
        prize: "$2,000 + Speaking Opportunities"
      }
    ]

    const mockLeaderboard: LeaderboardEntry[] = [
      { rank: 1, college: { name: "MIT" }, points: 2450, events: 15, wins: 8 },
      { rank: 2, college: { name: "Stanford University" }, points: 2200, events: 12, wins: 6 },
      { rank: 3, college: { name: "Harvard University" }, points: 1980, events: 14, wins: 5 },
      { rank: 4, college: { name: "UC Berkeley" }, points: 1750, events: 11, wins: 4 },
      { rank: 5, college: { name: "Yale University" }, points: 1620, events: 10, wins: 3 },
      { rank: 6, college: { name: "Princeton University" }, points: 1480, events: 9, wins: 3 },
      { rank: 7, college: { name: "Columbia University" }, points: 1350, events: 8, wins: 2 },
      { rank: 8, college: { name: "University of Chicago" }, points: 1200, events: 7, wins: 2 },
      { rank: 9, college: { name: "Cornell University" }, points: 1100, events: 6, wins: 2 },
      { rank: 10, college: { name: "Dartmouth College" }, points: 950, events: 5, wins: 1 }
    ]

    setTimeout(() => {
      setCompetitions(mockCompetitions)
      setFilteredCompetitions(mockCompetitions)
      setLeaderboard(mockLeaderboard)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = competitions

    if (searchTerm) {
      filtered = filtered.filter(competition =>
        competition.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        competition.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        competition.college.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(competition => competition.category === selectedCategory)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter(competition => competition.status === selectedStatus)
    }

    setFilteredCompetitions(filtered)
  }, [competitions, searchTerm, selectedCategory, selectedStatus])

  const handleRegister = async (competitionId: string) => {
    // Simulate registration
    setCompetitions(prev => prev.map(competition => 
      competition.id === competitionId 
        ? { ...competition, isRegistered: true, currentTeams: competition.currentTeams + 1 }
        : competition
    ))
  }

  const categories = ["all", "Technical", "Cultural", "Sports", "Academic"]
  const statuses = ["all", "UPCOMING", "ONGOING", "COMPLETED"]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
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
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/events">
                <Button variant="ghost">Events</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Competitions</h1>
          <p className="text-gray-600">
            Join exciting competitions and climb the leaderboards to become the top college.
          </p>
        </div>

        <Tabs defaultValue="competitions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="competitions">Competitions</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="my-competitions">My Competitions</TabsTrigger>
          </TabsList>

          <TabsContent value="competitions" className="space-y-6">
            {/* Filters */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search competitions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>
                        {status === "all" ? "All Status" : status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>

            {/* Competitions Grid */}
            <div className="grid gap-6">
              {filteredCompetitions.map((competition) => (
                <Card key={competition.id} className="card-hover">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{competition.title}</CardTitle>
                          <Badge className={competition.status === "UPCOMING" ? "bg-blue-100 text-blue-800" : 
                                           competition.status === "ONGOING" ? "bg-green-100 text-green-800" : 
                                           "bg-gray-100 text-gray-800"}>
                            {competition.status}
                          </Badge>
                        </div>
                        <CardDescription className="text-base mb-3">
                          {competition.description}
                        </CardDescription>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDateTime(new Date(competition.startDate))}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {competition.currentTeams}/{competition.maxTeams} teams
                          </div>
                          <div className="flex items-center">
                            <Award className="h-4 w-4 mr-1" />
                            {competition.prize}
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{competition.college.name}</p>
                          <p className="text-sm text-gray-600">Part of {competition.event.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{competition.category}</Badge>
                        {competition.isRegistered ? (
                          <Badge variant="success">Registered</Badge>
                        ) : (
                          <Button 
                            size="sm" 
                            onClick={() => handleRegister(competition.id)}
                            disabled={competition.status === "COMPLETED" || competition.currentTeams >= competition.maxTeams}
                          >
                            {competition.status === "COMPLETED" ? "Completed" : 
                             competition.currentTeams >= competition.maxTeams ? "Full" : "Register Team"}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  College Leaderboard
                </CardTitle>
                <CardDescription>
                  Rankings based on competition performance and points earned
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((entry) => (
                    <div key={entry.rank} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                          entry.rank === 1 ? "bg-yellow-500" :
                          entry.rank === 2 ? "bg-gray-400" :
                          entry.rank === 3 ? "bg-orange-600" :
                          "bg-blue-500"
                        }`}>
                          {entry.rank}
                        </div>
                        <div>
                          <h4 className="font-medium">{entry.college.name}</h4>
                          <p className="text-sm text-gray-600">
                            {entry.events} events • {entry.wins} wins
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-600">{entry.points.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="my-competitions">
            <Card>
              <CardHeader>
                <CardTitle>My Competitions</CardTitle>
                <CardDescription>
                  Track your registered competitions and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {competitions.filter(c => c.isRegistered).map((competition) => (
                    <div key={competition.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{competition.title}</h4>
                        <p className="text-sm text-gray-600">
                          {competition.college.name} • {formatDate(new Date(competition.startDate))}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={competition.status === "UPCOMING" ? "bg-blue-100 text-blue-800" : 
                                         competition.status === "ONGOING" ? "bg-green-100 text-green-800" : 
                                         "bg-gray-100 text-gray-800"}>
                          {competition.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                  {competitions.filter(c => c.isRegistered).length === 0 && (
                    <div className="text-center py-8">
                      <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No competitions yet</h3>
                      <p className="text-gray-600 mb-4">
                        Register for competitions to start competing and earning points.
                      </p>
                      <Button>Browse Competitions</Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
