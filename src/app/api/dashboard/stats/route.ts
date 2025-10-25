import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get total employees count
    const totalEmployees = await prisma.employee.count()
    
    // Get total training sessions conducted
    const totalTrainings = await prisma.trainingSession.count()
    
    // Calculate average score improvement
    const avgImprovement = await prisma.trainingResult.aggregate({
      _avg: { improvement: true }
    })
    
    // Calculate training participation rate
    const totalAttendanceRecords = await prisma.attendance.count()
    const participationRate = totalEmployees > 0 ? (totalAttendanceRecords / totalEmployees) * 100 : 0
    
    return NextResponse.json({
      totalEmployees,
      totalTrainings,
      averageScoreImprovement: avgImprovement._avg.improvement ? Math.round(Number(avgImprovement._avg.improvement) * 10) / 10 : 0,
      trainingParticipationRate: Math.round(participationRate * 10) / 10
    })
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json({ error: 'Failed to fetch dashboard statistics' }, { status: 500 })
  }
}

