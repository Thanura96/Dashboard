import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const recentSessions = await prisma.trainingSession.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        program: { select: { title: true } }
      }
    })

    const recentAssessments = await prisma.assessment.findMany({
      take: 10,
      orderBy: { takenAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } }
      }
    })

    const activities = [
      ...recentSessions.map(session => ({
        id: session.id,
        type: 'session',
        user: session.user.name || session.user.email,
        action: session.status === 'COMPLETED' ? 'completed' : 'started',
        program: session.program.title,
        time: session.createdAt,
        score: session.score
      })),
      ...recentAssessments.map(assessment => ({
        id: assessment.id,
        type: 'assessment',
        user: assessment.user.name || assessment.user.email,
        action: assessment.passed ? 'passed' : 'failed',
        program: assessment.title,
        time: assessment.takenAt,
        score: assessment.score
      }))
    ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 10)

    return NextResponse.json(activities)
  } catch (error) {
    console.error('Error fetching activity:', error)
    return NextResponse.json({ error: 'Failed to fetch activity' }, { status: 500 })
  }
}

