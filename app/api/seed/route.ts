import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Create a dummy college if it doesn't exist
    let college = await prisma.college.findFirst({
      where: { name: 'Demo University' }
    })

    if (!college) {
      college = await prisma.college.create({
        data: {
          name: 'Demo University',
          description: 'A demo college for testing CampusVerse',
          location: 'Demo City, Demo State',
          website: 'https://demo-university.edu'
        }
      })
    }

    // Create a dummy user
    const hashedPassword = await bcrypt.hash('password123', 12)
    
    const user = await prisma.user.create({
      data: {
        name: 'John Doe',
        email: 'john@demo-university.edu',
        password: hashedPassword,
        role: 'STUDENT',
        collegeId: college.id,
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      }
    })

    // Create some dummy achievements
    const achievements = [
      {
        title: 'First Steps',
        description: 'Welcome to CampusVerse!',
        icon: '👋',
        points: 10,
        category: 'WELCOME',
        userId: user.id
      },
      {
        title: 'Early Bird',
        description: 'Joined in the early days',
        icon: '🐦',
        points: 25,
        category: 'PARTICIPATION',
        userId: user.id
      }
    ]

    for (const achievement of achievements) {
      await prisma.achievement.create({
        data: {
          ...achievement,
          unlockedAt: new Date()
        }
      })
    }

    // Create a dummy club
    const club = await prisma.club.create({
      data: {
        name: 'Computer Science Club',
        description: 'A club for computer science enthusiasts',
        category: 'TECHNICAL',
        collegeId: college.id
      }
    })

    // Add user to the club
    await prisma.clubMember.create({
      data: {
        userId: user.id,
        clubId: club.id,
        role: 'MEMBER'
      }
    })

    // Create a dummy event
    await prisma.event.create({
      data: {
        title: 'Welcome Hackathon',
        description: 'A beginner-friendly hackathon for new students',
        category: 'TECHNICAL',
        type: 'COMPETITION',
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 hours later
        location: 'Demo University Campus',
        maxParticipants: 50,
        isPublic: true,
        status: 'UPCOMING',
        collegeId: college.id,
        clubId: club.id
      }
    })

    return NextResponse.json({
      message: 'Dummy user created successfully!',
      user: {
        name: user.name,
        email: user.email,
        password: 'password123',
        role: user.role,
        college: college.name
      }
    })

  } catch (error) {
    console.error('Error creating dummy user:', error)
    return NextResponse.json(
      { message: 'Error creating dummy user', error: error.message },
      { status: 500 }
    )
  }
}

