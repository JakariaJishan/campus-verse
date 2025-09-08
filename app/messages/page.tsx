"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { formatRelativeTime } from "@/lib/utils"
import {
    MessageSquare,
    MoreVertical,
    Phone,
    Search,
    Send,
    Trophy,
    Users,
    Video
} from "lucide-react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Message {
  id: string
  content: string
  senderId: string
  receiverId: string
  createdAt: string
  isRead: boolean
}

interface Conversation {
  id: string
  participant: {
    id: string
    name: string
    image?: string
    college: {
      name: string
    }
    isOnline: boolean
  }
  lastMessage?: {
    content: string
    createdAt: string
    senderId: string
  }
  unreadCount: number
}

interface User {
  id: string
  name: string
  image?: string
  college: {
    name: string
  }
  isOnline: boolean
  lastSeen?: string
}

export default function MessagesPage() {
  const { data: session } = useSession()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading conversations and users
    const mockConversations: Conversation[] = [
      {
        id: "1",
        participant: {
          id: "2",
          name: "Sarah Johnson",
          image: "/avatars/sarah.jpg",
          college: { name: "Stanford University" },
          isOnline: true
        },
        lastMessage: {
          content: "Hey! Are you ready for the hackathon tomorrow?",
          createdAt: "2024-02-14T15:30:00Z",
          senderId: "2"
        },
        unreadCount: 2
      },
      {
        id: "2",
        participant: {
          id: "3",
          name: "Michael Chen",
          image: "/avatars/michael.jpg",
          college: { name: "MIT" },
          isOnline: false
        },
        lastMessage: {
          content: "Thanks for the great collaboration on the project!",
          createdAt: "2024-02-14T12:15:00Z",
          senderId: "1"
        },
        unreadCount: 0
      },
      {
        id: "3",
        participant: {
          id: "4",
          name: "Emily Rodriguez",
          image: "/avatars/emily.jpg",
          college: { name: "Harvard University" },
          isOnline: true
        },
        lastMessage: {
          content: "The cultural fest was amazing! Can't wait for the next one.",
          createdAt: "2024-02-13T20:45:00Z",
          senderId: "4"
        },
        unreadCount: 1
      },
      {
        id: "4",
        participant: {
          id: "5",
          name: "David Kim",
          image: "/avatars/david.jpg",
          college: { name: "UC Berkeley" },
          isOnline: false
        },
        lastMessage: {
          content: "Let's team up for the robotics competition!",
          createdAt: "2024-02-12T09:20:00Z",
          senderId: "5"
        },
        unreadCount: 0
      }
    ]

    const mockUsers: User[] = [
      {
        id: "6",
        name: "Alex Thompson",
        image: "/avatars/alex.jpg",
        college: { name: "Yale University" },
        isOnline: true
      },
      {
        id: "7",
        name: "Lisa Wang",
        image: "/avatars/lisa.jpg",
        college: { name: "Princeton University" },
        isOnline: false
      },
      {
        id: "8",
        name: "James Wilson",
        image: "/avatars/james.jpg",
        college: { name: "Columbia University" },
        isOnline: true
      }
    ]

    setTimeout(() => {
      setConversations(mockConversations)
      setUsers(mockUsers)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    if (selectedConversation) {
      // Simulate loading messages for selected conversation
      const mockMessages: Message[] = [
        {
          id: "1",
          content: "Hi! I saw your profile and noticed we're both interested in AI/ML competitions.",
          senderId: selectedConversation,
          receiverId: session?.user?.id || "1",
          createdAt: "2024-02-14T14:00:00Z",
          isRead: true
        },
        {
          id: "2",
          content: "Hello! Yes, I'm really passionate about machine learning. Are you participating in the upcoming AI hackathon?",
          senderId: session?.user?.id || "1",
          receiverId: selectedConversation,
          createdAt: "2024-02-14T14:05:00Z",
          isRead: true
        },
        {
          id: "3",
          content: "Absolutely! I'm looking for a team. Would you like to collaborate?",
          senderId: selectedConversation,
          receiverId: session?.user?.id || "1",
          createdAt: "2024-02-14T14:10:00Z",
          isRead: true
        },
        {
          id: "4",
          content: "That sounds great! I have experience with Python and TensorFlow. What's your background?",
          senderId: session?.user?.id || "1",
          receiverId: selectedConversation,
          createdAt: "2024-02-14T14:15:00Z",
          isRead: true
        },
        {
          id: "5",
          content: "Perfect! I work with PyTorch and have done some computer vision projects. Let's discuss the details over a call?",
          senderId: selectedConversation,
          receiverId: session?.user?.id || "1",
          createdAt: "2024-02-14T14:20:00Z",
          isRead: false
        }
      ]
      setMessages(mockMessages)
    }
  }, [selectedConversation, session?.user?.id])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      senderId: session?.user?.id || "1",
      receiverId: selectedConversation,
      createdAt: new Date().toISOString(),
      isRead: false
    }

    setMessages(prev => [...prev, message])
    setNewMessage("")

    // Update last message in conversations
    setConversations(prev => prev.map(conv => 
      conv.id === selectedConversation 
        ? {
            ...conv,
            lastMessage: {
              content: newMessage,
              createdAt: new Date().toISOString(),
              senderId: session?.user?.id || "1"
            },
            unreadCount: 0
          }
        : conv
    ))
  }

  const startNewConversation = (userId: string) => {
    setSelectedConversation(userId)
    setMessages([])
  }

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.participant.college.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const currentConversation = conversations.find(conv => conv.id === selectedConversation)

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">
            Connect and collaborate with students from colleges worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Conversations</CardTitle>
                  <Badge variant="outline">{conversations.length}</Badge>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-4 cursor-pointer hover:bg-gray-50 border-b ${
                        selectedConversation === conversation.id ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                      }`}
                      onClick={() => setSelectedConversation(conversation.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.participant.image} />
                            <AvatarFallback>
                              {conversation.participant.name.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.participant.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-gray-900 truncate">
                              {conversation.participant.name}
                            </h4>
                            {conversation.unreadCount > 0 && (
                              <Badge variant="default" className="bg-blue-600">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.participant.college.name}
                          </p>
                          {conversation.lastMessage && (
                            <p className="text-sm text-gray-500 truncate mt-1">
                              {conversation.lastMessage.senderId === session?.user?.id ? "You: " : ""}
                              {conversation.lastMessage.content}
                            </p>
                          )}
                          {conversation.lastMessage && (
                            <p className="text-xs text-gray-400 mt-1">
                              {formatRelativeTime(new Date(conversation.lastMessage.createdAt))}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2">
            {selectedConversation ? (
              <Card className="h-full flex flex-col">
                {/* Chat Header */}
                <CardHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={currentConversation?.participant.image} />
                          <AvatarFallback>
                            {currentConversation?.participant.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        {currentConversation?.participant.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{currentConversation?.participant.name}</h3>
                        <p className="text-sm text-gray-600">
                          {currentConversation?.participant.college.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.senderId === session?.user?.id ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.senderId === session?.user?.id
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-900"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.senderId === session?.user?.id ? "text-blue-100" : "text-gray-500"
                          }`}>
                            {formatRelativeTime(new Date(message.createdAt))}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex items-center space-x-2">
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">
                    Choose a conversation from the list to start messaging.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Suggested Connections */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Suggested Connections
            </CardTitle>
            <CardDescription>
              Connect with students who share similar interests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {users.map((user) => (
                <div key={user.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.image} />
                      <AvatarFallback>
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    {user.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{user.name}</h4>
                    <p className="text-xs text-gray-600">{user.college.name}</p>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => startNewConversation(user.id)}
                  >
                    Message
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
