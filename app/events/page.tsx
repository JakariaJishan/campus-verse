"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatDateTime, getClubCategoryColor, getEventStatusColor } from "@/lib/utils"
import {
    Calendar,
    Filter,
    MapPin,
    Plus,
    Search,
    Star,
    Trophy,
    Users
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Event {
  id: string
  title: string
  description: string
  category: string
  type: string
  startDate: string
  endDate: string
  location: string
  maxParticipants: number
  currentParticipants: number
  status: string
  college: {
    name: string
    logo?: string
  }
  club?: {
    name: string
    category: string
  }
  isRegistered: boolean
  points: number
}

export default function EventsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading events
    const mockEvents: Event[] = [
      {
        id: "1",
        title: "Inter-College Hackathon 2024",
        description: "A 48-hour coding competition where teams from different colleges will build innovative solutions to real-world problems.",
        category: "Technical",
        type: "Competition",
        startDate: "2024-02-15T09:00:00Z",
        endDate: "2024-02-17T18:00:00Z",
        location: "MIT Campus, Boston",
        maxParticipants: 200,
        currentParticipants: 156,
        status: "UPCOMING",
        college: {
          name: "Massachusetts Institute of Technology",
          logo: "/logos/mit.png"
        },
        club: {
          name: "Computer Science Club",
          category: "Technical"
        },
        isRegistered: false,
        points: 100
      },
      {
        id: "2",
        title: "Cultural Fest - Dance Competition",
        description: "Showcase your dancing skills in various categories including classical, contemporary, and folk dance.",
        category: "Cultural",
        type: "Competition",
        startDate: "2024-02-10T14:00:00Z",
        endDate: "2024-02-10T20:00:00Z",
        location: "Stanford University, California",
        maxParticipants: 50,
        currentParticipants: 32,
        status: "UPCOMING",
        college: {
          name: "Stanford University",
          logo: "/logos/stanford.png"
        },
        club: {
          name: "Cultural Society",
          category: "Cultural"
        },
        isRegistered: true,
        points: 75
      },
      {
        id: "3",
        title: "Sports Tournament - Football",
        description: "Annual inter-college football tournament with knockout rounds and exciting matches.",
        category: "Sports",
        type: "Tournament",
        startDate: "2024-02-08T10:00:00Z",
        endDate: "2024-02-08T16:00:00Z",
        location: "Harvard Stadium, Cambridge",
        maxParticipants: 100,
        currentParticipants: 100,
        status: "COMPLETED",
        college: {
          name: "Harvard University",
          logo: "/logos/harvard.png"
        },
        club: {
          name: "Sports Club",
          category: "Sports"
        },
        isRegistered: false,
        points: 50
      },
      {
        id: "4",
        title: "AI & Machine Learning Workshop",
        description: "Learn the fundamentals of AI and ML with hands-on projects and expert guidance.",
        category: "Technical",
        type: "Workshop",
        startDate: "2024-02-20T10:00:00Z",
        endDate: "2024-02-20T16:00:00Z",
        location: "UC Berkeley, California",
        maxParticipants: 80,
        currentParticipants: 45,
        status: "UPCOMING",
        college: {
          name: "UC Berkeley",
          logo: "/logos/berkeley.png"
        },
        club: {
          name: "AI Research Club",
          category: "Technical"
        },
        isRegistered: false,
        points: 25
      },
      {
        id: "5",
        title: "Debate Championship",
        description: "Annual debate competition on current affairs and social issues.",
        category: "Academic",
        type: "Competition",
        startDate: "2024-02-12T09:00:00Z",
        endDate: "2024-02-12T17:00:00Z",
        location: "Yale University, Connecticut",
        maxParticipants: 60,
        currentParticipants: 28,
        status: "UPCOMING",
        college: {
          name: "Yale University",
          logo: "/logos/yale.png"
        },
        club: {
          name: "Debate Society",
          category: "Academic"
        },
        isRegistered: false,
        points: 60
      }
    ]

    setTimeout(() => {
      setEvents(mockEvents)
      setFilteredEvents(mockEvents)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = events

    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.college.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(event => event.category === selectedCategory)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter(event => event.status === selectedStatus)
    }

    setFilteredEvents(filtered)
  }, [events, searchTerm, selectedCategory, selectedStatus])

  const handleRegister = async (eventId: string) => {
    // Simulate registration
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, isRegistered: true, currentParticipants: event.currentParticipants + 1 }
        : event
    ))
  }

  const categories = ["all", "Technical", "Cultural", "Sports", "Academic", "Social"]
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
              <Link href="/events/create">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Events</h1>
          <p className="text-gray-600">
            Discover and join exciting events happening across colleges worldwide.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search events..."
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

        {/* Events Grid */}
        <div className="grid gap-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="card-hover">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <CardTitle className="text-xl">{event.title}</CardTitle>
                      <Badge className={getEventStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-base mb-3">
                      {event.description}
                    </CardDescription>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDateTime(new Date(event.startDate))}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {event.location}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {event.currentParticipants}/{event.maxParticipants}
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        {event.points} points
                      </div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Trophy className="h-6 w-6 text-gray-600" />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{event.college.name}</p>
                      {event.club && (
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className={getClubCategoryColor(event.club.category)}>
                            {event.club.name}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{event.category}</Badge>
                    <Badge variant="secondary">{event.type}</Badge>
                    {event.isRegistered ? (
                      <Badge variant="success">Registered</Badge>
                    ) : (
                      <Button 
                        size="sm" 
                        onClick={() => handleRegister(event.id)}
                        disabled={event.status === "COMPLETED" || event.currentParticipants >= event.maxParticipants}
                      >
                        {event.status === "COMPLETED" ? "Completed" : 
                         event.currentParticipants >= event.maxParticipants ? "Full" : "Register"}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or check back later for new events.
            </p>
            <Link href="/events/create">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
