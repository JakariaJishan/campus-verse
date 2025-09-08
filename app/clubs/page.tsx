"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getClubCategoryColor } from "@/lib/utils"
import {
    Calendar,
    Filter,
    Plus,
    Search,
    Trophy,
    Users
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Club {
  id: string
  name: string
  description: string
  category: string
  logo?: string
  college: {
    name: string
  }
  members: number
  events: number
  isMember: boolean
  role?: string
}

export default function ClubsPage() {
  const { data: session } = useSession()
  const [clubs, setClubs] = useState<Club[]>([])
  const [filteredClubs, setFilteredClubs] = useState<Club[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading clubs
    const mockClubs: Club[] = [
      {
        id: "1",
        name: "Computer Science Club",
        description: "A club for computer science enthusiasts to collaborate on projects and learn new technologies.",
        category: "TECHNICAL",
        college: { name: "Demo University" },
        members: 45,
        events: 12,
        isMember: true,
        role: "MEMBER"
      },
      {
        id: "2",
        name: "Drama Society",
        description: "Express your creativity through theater, acting, and stage production.",
        category: "CULTURAL",
        college: { name: "Demo University" },
        members: 32,
        events: 8,
        isMember: false
      },
      {
        id: "3",
        name: "Football Club",
        description: "Join our football team and compete in inter-college tournaments.",
        category: "SPORTS",
        college: { name: "Demo University" },
        members: 28,
        events: 15,
        isMember: false
      },
      {
        id: "4",
        name: "Debate Society",
        description: "Sharpen your argumentation skills and participate in debate competitions.",
        category: "ACADEMIC",
        college: { name: "Demo University" },
        members: 18,
        events: 6,
        isMember: false
      },
      {
        id: "5",
        name: "Music Club",
        description: "Create, perform, and enjoy music with fellow musicians.",
        category: "CULTURAL",
        college: { name: "Demo University" },
        members: 25,
        events: 10,
        isMember: false
      }
    ]

    setTimeout(() => {
      setClubs(mockClubs)
      setFilteredClubs(mockClubs)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = clubs

    if (searchTerm) {
      filtered = filtered.filter(club =>
        club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        club.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        club.college.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(club => club.category === selectedCategory)
    }

    setFilteredClubs(filtered)
  }, [clubs, searchTerm, selectedCategory])

  const handleJoinClub = async (clubId: string) => {
    setClubs(prev => prev.map(club => 
      club.id === clubId 
        ? { ...club, isMember: true, members: club.members + 1, role: "MEMBER" }
        : club
    ))
  }

  const categories = ["all", "TECHNICAL", "CULTURAL", "SPORTS", "ACADEMIC", "SOCIAL", "LITERARY"]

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Clubs</h1>
          <p className="text-gray-600">
            Discover and join clubs that match your interests and passions.
          </p>
        </div>

        <Tabs defaultValue="all-clubs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all-clubs">All Clubs</TabsTrigger>
            <TabsTrigger value="my-clubs">My Clubs</TabsTrigger>
            <TabsTrigger value="create-club">Create Club</TabsTrigger>
          </TabsList>

          <TabsContent value="all-clubs" className="space-y-6">
            {/* Filters */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search clubs..."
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
                <Button variant="outline" className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>

            {/* Clubs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClubs.map((club) => (
                <Card key={club.id} className="card-hover">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{club.name}</CardTitle>
                        <CardDescription className="text-base mb-3">
                          {club.description}
                        </CardDescription>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {club.members} members
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {club.events} events
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Users className="h-6 w-6 text-gray-600" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={getClubCategoryColor(club.category)}>
                          {club.category}
                        </Badge>
                        <span className="text-sm text-gray-600">{club.college.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {club.isMember ? (
                          <Badge variant="success">
                            {club.role === "PRESIDENT" ? "President" : 
                             club.role === "VICE_PRESIDENT" ? "Vice President" :
                             club.role === "SECRETARY" ? "Secretary" :
                             club.role === "TREASURER" ? "Treasurer" : "Member"}
                          </Badge>
                        ) : (
                          <Button 
                            size="sm" 
                            onClick={() => handleJoinClub(club.id)}
                          >
                            Join Club
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredClubs.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No clubs found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or check back later for new clubs.
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Club
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="my-clubs">
            <Card>
              <CardHeader>
                <CardTitle>My Clubs</CardTitle>
                <CardDescription>
                  Clubs you're a member of
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clubs.filter(club => club.isMember).map((club) => (
                    <Card key={club.id} className="border-green-200 bg-green-50">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg">{club.name}</CardTitle>
                            <CardDescription className="text-sm">
                              {club.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <Badge variant="success">
                            {club.role === "PRESIDENT" ? "President" : 
                             club.role === "VICE_PRESIDENT" ? "Vice President" :
                             club.role === "SECRETARY" ? "Secretary" :
                             club.role === "TREASURER" ? "Treasurer" : "Member"}
                          </Badge>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {clubs.filter(club => club.isMember).length === 0 && (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No clubs yet</h3>
                    <p className="text-gray-600 mb-4">
                      Join clubs to start collaborating with other students.
                    </p>
                    <Button>Browse Clubs</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="create-club">
            <Card>
              <CardHeader>
                <CardTitle>Create New Club</CardTitle>
                <CardDescription>
                  Start a new club and bring students together
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Club Creation</h3>
                  <p className="text-gray-600 mb-4">
                    Club creation features coming soon. Contact your college admin to create a new club.
                  </p>
                  <Button variant="outline">Contact Admin</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
