import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const programs = await prisma.trainingProgram.findMany({
      where: { isActive: true },
      include: {
        sessions: {
          where: { status: 'COMPLETED' },
          select: { score: true }
        },
        _count: {
          select: { sessions: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const programsWithStats = programs.map(program => {
      const completedSessions = program.sessions.length
      const averageScore = completedSessions > 0 
        ? program.sessions.reduce((sum, session) => sum + (session.score || 0), 0) / completedSessions
        : 0

      return {
        id: program.id,
        title: program.title,
        description: program.description,
        category: program.category,
        duration: program.duration,
        totalSessions: program._count.sessions,
        completedSessions,
        averageScore: Math.round(averageScore * 10) / 10,
        completionRate: program._count.sessions > 0 
          ? Math.round((completedSessions / program._count.sessions) * 100 * 10) / 10 
          : 0
      }
    })

    return NextResponse.json(programsWithStats)
  } catch (error) {
    console.error('Error fetching programs:', error)
    return NextResponse.json({ error: 'Failed to fetch programs' }, { status: 500 })
  }
}

