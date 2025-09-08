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
    BarChart3,
    Calendar,
    Edit,
    Eye,
    Plus,
    Search,
    Shield,
    Target,
    TrendingUp,
    Trophy,
    Users
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface AdminStats {
  totalUsers: number
  totalEvents: number
  totalCompetitions: number
  totalColleges: number
  activeUsers: number
  pendingEvents: number
}

interface User {
  id: string
  name: string
  email: string
  role: string
  college: {
    name: string
  }
  createdAt: string
  isActive: boolean
}

interface Event {
  id: string
  title: string
  category: string
  status: string
  college: {
    name: string
  }
  startDate: string
  participants: number
  maxParticipants: number
}

interface College {
  id: string
  name: string
  description: string
  users: number
  events: number
  points: number
  isVerified: boolean
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalEvents: 0,
    totalCompetitions: 0,
    totalColleges: 0,
    activeUsers: 0,
    pendingEvents: 0
  })
  const [users, setUsers] = useState<User[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [colleges, setColleges] = useState<College[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
      return
    }

    // Check if user is admin
    if (session?.user?.role !== "SUPER_ADMIN" && session?.user?.role !== "COLLEGE_ADMIN") {
      router.push("/dashboard")
      return
    }

    // Simulate loading admin data
    const mockStats: AdminStats = {
      totalUsers: 15420,
      totalEvents: 1250,
      totalCompetitions: 340,
      totalColleges: 150,
      activeUsers: 12800,
      pendingEvents: 25
    }

    const mockUsers: User[] = [
      {
        id: "1",
        name: "John Doe",
        email: "john@mit.edu",
        role: "STUDENT",
        college: { name: "MIT" },
        createdAt: "2024-01-15T10:30:00Z",
        isActive: true
      },
      {
        id: "2",
        name: "Sarah Johnson",
        email: "sarah@stanford.edu",
        role: "CLUB_ADMIN",
        college: { name: "Stanford University" },
        createdAt: "2024-01-10T14:20:00Z",
        isActive: true
      },
      {
        id: "3",
        name: "Michael Chen",
        email: "michael@harvard.edu",
        role: "COLLEGE_ADMIN",
        college: { name: "Harvard University" },
        createdAt: "2024-01-05T09:15:00Z",
        isActive: true
      }
    ]

    const mockEvents: Event[] = [
      {
        id: "1",
        title: "Inter-College Hackathon 2024",
        category: "Technical",
        status: "PENDING",
        college: { name: "MIT" },
        startDate: "2024-02-15T09:00:00Z",
        participants: 156,
        maxParticipants: 200
      },
      {
        id: "2",
        title: "Cultural Fest - Dance Competition",
        category: "Cultural",
        status: "APPROVED",
        college: { name: "Stanford University" },
        startDate: "2024-02-10T14:00:00Z",
        participants: 32,
        maxParticipants: 50
      },
      {
        id: "3",
        title: "Sports Tournament - Football",
        category: "Sports",
        status: "APPROVED",
        college: { name: "Harvard University" },
        startDate: "2024-02-08T10:00:00Z",
        participants: 100,
        maxParticipants: 100
      }
    ]

    const mockColleges: College[] = [
      {
        id: "1",
        name: "Massachusetts Institute of Technology",
        description: "Leading research university in technology and engineering",
        users: 1250,
        events: 45,
        points: 2450,
        isVerified: true
      },
      {
        id: "2",
        name: "Stanford University",
        description: "Private research university in Stanford, California",
        users: 1100,
        events: 38,
        points: 2200,
        isVerified: true
      },
      {
        id: "3",
        name: "Harvard University",
        description: "Private Ivy League research university",
        users: 980,
        events: 42,
        points: 1980,
        isVerified: true
      }
    ]

    setTimeout(() => {
      setStats(mockStats)
      setUsers(mockUsers)
      setEvents(mockEvents)
      setColleges(mockColleges)
      setIsLoading(false)
    }, 1000)
  }, [session, status, router])

  const handleApproveEvent = (eventId: string) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, status: "APPROVED" }
        : event
    ))
  }

  const handleRejectEvent = (eventId: string) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, status: "REJECTED" }
        : event
    ))
  }

  const handleToggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, isActive: !user.isActive }
        : user
    ))
  }

  const handleVerifyCollege = (collegeId: string) => {
    setColleges(prev => prev.map(college => 
      college.id === collegeId 
        ? { ...college, isVerified: true }
        : college
    ))
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.college.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!session || (session.user.role !== "SUPER_ADMIN" && session.user.role !== "COLLEGE_ADMIN")) {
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
              <Badge variant="outline" className="ml-4">
                <Shield className="h-3 w-3 mr-1" />
                Admin
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Button variant="ghost" onClick={() => router.push("/api/auth/signout")}>
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">
            Manage users, events, and colleges across the platform.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.activeUsers.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Events</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalEvents.toLocaleString()}</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Events</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pendingEvents}</p>
                </div>
                <Target className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Competitions</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalCompetitions}</p>
                </div>
                <Trophy className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Colleges</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalColleges}</p>
                </div>
                <Award className="h-8 w-8 text-indigo-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="colleges">Colleges</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Events */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Events</CardTitle>
                      <CardDescription>Latest events requiring attention</CardDescription>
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
                    {events.slice(0, 5).map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-gray-600">
                            {event.college.name} • {formatDate(new Date(event.startDate))}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={event.status === "PENDING" ? "bg-yellow-100 text-yellow-800" : 
                                           event.status === "APPROVED" ? "bg-green-100 text-green-800" : 
                                           "bg-red-100 text-red-800"}>
                            {event.status}
                          </Badge>
                          {event.status === "PENDING" && (
                            <div className="flex space-x-1">
                              <Button size="sm" variant="outline" onClick={() => handleApproveEvent(event.id)}>
                                Approve
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleRejectEvent(event.id)}>
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Colleges */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Colleges</CardTitle>
                  <CardDescription>Colleges with highest points and activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {colleges.slice(0, 5).map((college, index) => (
                      <div key={college.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                            index === 0 ? "bg-yellow-500" :
                            index === 1 ? "bg-gray-400" :
                            index === 2 ? "bg-orange-600" :
                            "bg-blue-500"
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium">{college.name}</h4>
                            <p className="text-sm text-gray-600">
                              {college.users} users • {college.events} events
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">{college.points}</p>
                          <p className="text-sm text-gray-600">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage user accounts and permissions</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="STUDENT">Student</SelectItem>
                      <SelectItem value="CLUB_ADMIN">Club Admin</SelectItem>
                      <SelectItem value="COLLEGE_ADMIN">College Admin</SelectItem>
                      <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-500">{user.college.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{user.role}</Badge>
                        <Badge className={user.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                          {user.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <Button variant="ghost" size="sm" onClick={() => handleToggleUserStatus(user.id)}>
                          {user.isActive ? "Deactivate" : "Activate"}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Management</CardTitle>
                <CardDescription>Review and manage platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{event.title}</h4>
                        <p className="text-sm text-gray-600">
                          {event.college.name} • {event.category} • {event.participants}/{event.maxParticipants} participants
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatDateTime(new Date(event.startDate))}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={event.status === "PENDING" ? "bg-yellow-100 text-yellow-800" : 
                                         event.status === "APPROVED" ? "bg-green-100 text-green-800" : 
                                         "bg-red-100 text-red-800"}>
                          {event.status}
                        </Badge>
                        {event.status === "PENDING" && (
                          <div className="flex space-x-1">
                            <Button size="sm" onClick={() => handleApproveEvent(event.id)}>
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleRejectEvent(event.id)}>
                              Reject
                            </Button>
                          </div>
                        )}
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="colleges" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>College Management</CardTitle>
                <CardDescription>Manage college registrations and verifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {colleges.map((college) => (
                    <div key={college.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{college.name}</h4>
                        <p className="text-sm text-gray-600">{college.description}</p>
                        <p className="text-sm text-gray-500">
                          {college.users} users • {college.events} events • {college.points} points
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={college.isVerified ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                          {college.isVerified ? "Verified" : "Pending"}
                        </Badge>
                        {!college.isVerified && (
                          <Button size="sm" onClick={() => handleVerifyCollege(college.id)}>
                            Verify
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Analytics</CardTitle>
                <CardDescription>Insights and metrics about platform usage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Analytics Dashboard</h3>
                  <p className="text-gray-600">
                    Detailed analytics and reporting features coming soon.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
