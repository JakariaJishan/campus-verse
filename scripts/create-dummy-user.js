const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createDummyUser() {
  try {
    // First, create a dummy college if it doesn't exist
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
      console.log('✅ Created demo college:', college.name)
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

    console.log('✅ Created dummy user:')
    console.log('   Name:', user.name)
    console.log('   Email:', user.email)
    console.log('   Password: password123')
    console.log('   Role:', user.role)
    console.log('   College:', college.name)

    // Create some dummy achievements
    const achievements = [
      {
        title: 'First Steps',
        description: 'Welcome to CampusVerse!',
        icon: '👋',
        points: 10,
        category: 'Welcome',
        userId: user.id
      },
      {
        title: 'Early Bird',
        description: 'Joined in the early days',
        icon: '🐦',
        points: 25,
        category: 'Participation',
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

    console.log('✅ Created dummy achievements')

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

    console.log('✅ Created dummy club and added user as member')

    console.log('\n🎉 Dummy user setup complete!')
    console.log('You can now sign in with:')
    console.log('   Email: john@demo-university.edu')
    console.log('   Password: password123')

  } catch (error) {
    console.error('❌ Error creating dummy user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createDummyUser()

