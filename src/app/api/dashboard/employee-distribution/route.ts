import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get employee distribution by plant
    const employeeDistribution = await prisma.plant.findMany({
      include: {
        employees: true
      }
    })

    const totalEmployees = await prisma.employee.count()

    const distributionData = employeeDistribution.map(plant => ({
      plant: plant.plantId,
      count: plant.employees.length,
      percentage: totalEmployees > 0 ? Math.round((plant.employees.length / totalEmployees) * 100) : 0
    }))

    return NextResponse.json(distributionData)
  } catch (error) {
    console.error('Error fetching employee distribution:', error)
    return NextResponse.json({ error: 'Failed to fetch employee distribution' }, { status: 500 })
  }
}

