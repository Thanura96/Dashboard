import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get monthly score improvement data
    const monthlyData = await prisma.trainingResult.findMany({
      include: {
        session: true
      },
      orderBy: {
        session: {
          startDate: 'asc'
        }
      }
    })

    // Group by month and calculate average improvement
    const monthlyImprovement = monthlyData.reduce((acc, result) => {
      const month = result.session.startDate.toISOString().slice(0, 7) // YYYY-MM format
      if (!acc[month]) {
        acc[month] = { total: 0, count: 0 }
      }
      acc[month].total += Number(result.improvement)
      acc[month].count += 1
      return acc
    }, {} as Record<string, { total: number, count: number }>)

    const monthlyChartData = Object.entries(monthlyImprovement).map(([month, data]) => ({
      month: new Date(month).toLocaleDateString('en-US', { month: 'short' }),
      improvement: Math.round((data.total / data.count) * 10) / 10
    }))

    return NextResponse.json(monthlyChartData)
  } catch (error) {
    console.error('Error fetching monthly score improvement:', error)
    return NextResponse.json({ error: 'Failed to fetch monthly score improvement' }, { status: 500 })
  }
}

