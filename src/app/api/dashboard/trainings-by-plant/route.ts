import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get all plants first
    const plants = await prisma.plant.findMany({
      select: {
        plantId: true,
        plantName: true
      }
    })

    // Get all training sessions with their training details
    const allSessions = await prisma.trainingSession.findMany({
      include: {
        training: true,
        plant: true
      }
    })

    // Group sessions by plant
    const sessionsByPlant = allSessions.reduce((acc, session) => {
      const plantId = session.plant.plantId
      if (!acc[plantId]) {
        acc[plantId] = []
      }
      acc[plantId].push(session)
      return acc
    }, {} as Record<string, any[]>)

    // Process each plant
    const plantData = plants.map(plant => {
      const sessions = sessionsByPlant[plant.plantId] || []
      
      // More flexible filtering - check for partial matches in training names
      const clockwiseChecking = sessions.filter(s => 
        s.training.trainingName.toLowerCase().includes('clockwise') ||
        s.training.trainingName.toLowerCase().includes('clock')
      ).length
      
      const defectChecking = sessions.filter(s => 
        s.training.trainingName.toLowerCase().includes('defect') ||
        s.training.trainingName.toLowerCase().includes('quality')
      ).length
      
      const measurement = sessions.filter(s => 
        s.training.trainingName.toLowerCase().includes('measurement') ||
        s.training.trainingName.toLowerCase().includes('measure')
      ).length

      return {
        plant: plant.plantId,
        clockwiseChecking,
        defectChecking,
        measurement
      }
    })

    return NextResponse.json(plantData)
  } catch (error) {
    console.error('Error fetching trainings by plant:', error)
    return NextResponse.json({ error: 'Failed to fetch trainings by plant' }, { status: 500 })
  }
}

