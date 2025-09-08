import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    const where: any = {}

    if (category && category !== "all") {
      where.category = category
    }

    if (status && status !== "all") {
      where.status = status
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { college: { name: { contains: search, mode: "insensitive" } } }
      ]
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        college: true,
        club: true,
        registrations: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        startDate: "desc"
      }
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    const {
      title,
      description,
      category,
      type,
      startDate,
      endDate,
      location,
      maxParticipants,
      isPublic
    } = await request.json()

    // For demo purposes, use the first available college
    let college = await prisma.college.findFirst()
    
    if (!college) {
      // Create a demo college if none exists
      college = await prisma.college.create({
        data: {
          name: 'Demo University',
          description: 'A demo college for testing',
          location: 'Demo City'
        }
      })
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        category: category as any,
        type: type as any,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        location,
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : null,
        isPublic: isPublic !== false,
        collegeId: college.id,
        status: "UPCOMING"
      },
      include: {
        college: true,
        club: true
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    )
  }
}
