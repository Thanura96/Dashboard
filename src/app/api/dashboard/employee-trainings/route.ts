import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const plantFilter = searchParams.get('plant')
    const trainingFilter = searchParams.get('training')
    const completedOnly = searchParams.get('completed') === 'true'

    // Build where clause for filtering
    const whereClause: any = {}
    
    if (plantFilter && plantFilter !== 'all') {
      whereClause.plantId = plantFilter
    }
    
    if (trainingFilter && trainingFilter !== 'all') {
      whereClause.trainingName = {
        contains: trainingFilter,
        mode: 'insensitive'
      }
    }

    // Get employee training results with related data
    const employeeTrainings = await prisma.trainingResult.findMany({
      where: whereClause,
      include: {
        employee: true,
        plant: true,
        training: true,
        session: true
      },
      orderBy: {
        session: {
          startDate: 'desc'
        }
      },
      take: limit
    })

    // Transform data for the table
    const tableData = employeeTrainings.map(result => {
      let status = 'Not Attended'
      
      if (Number(result.preScore) > 0 && Number(result.postScore) > 0) {
        status = 'Completed'
      } else if (Number(result.preScore) > 0 && Number(result.postScore) === 0) {
        status = 'In-progress'
      }

      // Filter by completion status if requested
      if (completedOnly && status !== 'Completed') {
        return null
      }

      return {
        employeeId: result.employee.employeeId,
        plant: result.plant.plantId,
        training: result.training.trainingName,
        status,
        preScore: Number(result.preScore),
        postScore: Number(result.postScore)
      }
    }).filter(Boolean)

    return NextResponse.json(tableData)
  } catch (error) {
    console.error('Error fetching employee trainings:', error)
    return NextResponse.json({ error: 'Failed to fetch employee trainings' }, { status: 500 })
  }
}
