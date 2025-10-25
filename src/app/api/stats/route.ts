import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get basic statistics
    const [
      totalUsers,
      activePrograms,
      totalSessions,
      completedSessions,
      averageScore,
      pendingAssessments
    ] = await Promise.all([
      prisma.user.count(),
      prisma.trainingProgram.count({ where: { isActive: true } }),
      prisma.trainingSession.count(),
      prisma.trainingSession.count({ where: { status: 'COMPLETED' } }),
      prisma.trainingSession.aggregate({
        where: { score: { not: null } },
        _avg: { score: true }
      }),
      prisma.assessment.count({ where: { passed: false } })
    ])

    const completionRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0

    return NextResponse.json({
      totalUsers,
      activePrograms,
      totalSessions,
      completedSessions,
      completionRate: Math.round(completionRate * 10) / 10,
      averageScore: averageScore._avg.score ? Math.round(averageScore._avg.score * 10) / 10 : 0,
      pendingAssessments
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch statistics' }, { status: 500 })
  }
}

