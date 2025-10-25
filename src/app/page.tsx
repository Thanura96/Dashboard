"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, ChevronDown } from "lucide-react"
import { 
  TrainingsByPlantChart, 
  MonthlyScoreImprovementChart, 
  EmployeeDistributionChart 
} from "@/components/dashboard-charts"

interface DashboardStats {
  totalEmployees: number
  totalTrainings: number
  averageScoreImprovement: number
  trainingParticipationRate: number
}

interface TrainingsByPlantData {
  plant: string
  clockwiseChecking: number
  defectChecking: number
  measurement: number
}

interface MonthlyScoreData {
  month: string
  improvement: number
}

interface EmployeeDistributionData {
  plant: string
  count: number
  percentage: number
}

interface EmployeeTraining {
  employeeId: string
  plant: string
  training: string
  status: string
  preScore: number
  postScore: number
}

export default function ApparelTrainingDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [trainingsByPlant, setTrainingsByPlant] = useState<TrainingsByPlantData[]>([])
  const [monthlyImprovement, setMonthlyImprovement] = useState<MonthlyScoreData[]>([])
  const [employeeDistribution, setEmployeeDistribution] = useState<EmployeeDistributionData[]>([])
  const [employeeTrainings, setEmployeeTrainings] = useState<EmployeeTraining[]>([])
  const [loading, setLoading] = useState(true)
  
  // Filter states
  const [plantFilter, setPlantFilter] = useState('all')
  const [employeeFilter, setEmployeeFilter] = useState('all')
  const [trainingFilter, setTrainingFilter] = useState('all')
  const [completedOnly, setCompletedOnly] = useState(false)

  useEffect(() => {
    fetchDashboardData()
  }, [plantFilter, trainingFilter, completedOnly])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch all dashboard data in parallel
      const [statsRes, trainingsRes, monthlyRes, distributionRes, trainingsTableRes] = await Promise.all([
        fetch('/api/dashboard/stats'),
        fetch('/api/dashboard/trainings-by-plant'),
        fetch('/api/dashboard/monthly-improvement'),
        fetch('/api/dashboard/employee-distribution'),
        fetch(`/api/dashboard/employee-trainings?plant=${plantFilter}&training=${trainingFilter}&completed=${completedOnly}`)
      ])

      const [statsData, trainingsData, monthlyData, distributionData, trainingsTableData] = await Promise.all([
        statsRes.json(),
        trainingsRes.json(),
        monthlyRes.json(),
        distributionRes.json(),
        trainingsTableRes.json()
      ])

      // Set data with fallbacks for empty responses
      setStats(statsData || { totalEmployees: 2000, totalTrainings: 170, averageScoreImprovement: 12, trainingParticipationRate: 85 })
      setTrainingsByPlant(Array.isArray(trainingsData) && trainingsData.length > 0 ? trainingsData : [
        { plant: "AG", clockwiseChecking: 120, defectChecking: 80, measurement: 60 },
        { plant: "CS", clockwiseChecking: 100, defectChecking: 90, measurement: 70 },
        { plant: "K1", clockwiseChecking: 80, defectChecking: 70, measurement: 50 },
        { plant: "T1", clockwiseChecking: 90, defectChecking: 60, measurement: 40 },
        { plant: "T2", clockwiseChecking: 70, defectChecking: 50, measurement: 30 },
        { plant: "CB", clockwiseChecking: 60, defectChecking: 40, measurement: 20 },
        { plant: "D4", clockwiseChecking: 50, defectChecking: 30, measurement: 15 },
      ])
      setMonthlyImprovement(Array.isArray(monthlyData) && monthlyData.length > 0 ? monthlyData : [
        { month: "Jan", improvement: 8 },
        { month: "Feb", improvement: 10 },
        { month: "Mar", improvement: 12 },
        { month: "Apr", improvement: 14 },
        { month: "May", improvement: 16 },
        { month: "Jun", improvement: 18 },
        { month: "Jul", improvement: 15 },
        { month: "Aug", improvement: 17 },
        { month: "Sep", improvement: 19 },
        { month: "Oct", improvement: 20 },
        { month: "Nov", improvement: 18 },
        { month: "Dec", improvement: 22 },
      ])
      setEmployeeDistribution(Array.isArray(distributionData) && distributionData.length > 0 ? distributionData : [
        { plant: "AG", count: 500, percentage: 25 },
        { plant: "CS", count: 300, percentage: 15 },
        { plant: "K1", count: 300, percentage: 15 },
        { plant: "T1", count: 300, percentage: 15 },
        { plant: "T2", count: 200, percentage: 10 },
        { plant: "CB", count: 200, percentage: 10 },
        { plant: "D4", count: 200, percentage: 10 },
      ])
      setEmployeeTrainings(Array.isArray(trainingsTableData) && trainingsTableData.length > 0 ? trainingsTableData : [
        { employeeId: "ETF001", plant: "A5", training: "Clockwise Check", status: "Completed", preScore: 61, postScore: 85 },
        { employeeId: "ETF002", plant: "C5", training: "Defect Checking", status: "In-progress", preScore: 45, postScore: 65 },
        { employeeId: "ETF003", plant: "K1", training: "Measurement Che", status: "Not Attended", preScore: 35, postScore: 35 },
        { employeeId: "ETF004", plant: "T1", training: "Clockwise Check", status: "Completed", preScore: 70, postScore: 92 },
        { employeeId: "ETF005", plant: "T2", training: "Defect Checking", status: "Completed", preScore: 55, postScore: 78 },
      ])
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      // Set fallback data on error
      setStats({ totalEmployees: 0, totalTrainings: 0, averageScoreImprovement: 0, trainingParticipationRate: 0 })
      setTrainingsByPlant([])
      setMonthlyImprovement([])
      setEmployeeDistribution([])
      setEmployeeTrainings([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Apparel Training</h1>
            
            <div className="flex items-center space-x-4">
              {/* Filters */}
              <div className="flex items-center space-x-2">
                <Select value={plantFilter} onValueChange={setPlantFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Plant" />
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Plants</SelectItem>
                    <SelectItem value="AG">AG</SelectItem>
                    <SelectItem value="CS">CS</SelectItem>
                    <SelectItem value="K1">K1</SelectItem>
                    <SelectItem value="T1">T1</SelectItem>
                    <SelectItem value="T2">T2</SelectItem>
                    <SelectItem value="CB">CB</SelectItem>
                    <SelectItem value="D4">D4</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Employee" />
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Employees</SelectItem>
                    <SelectItem value="ETF001">ETF001</SelectItem>
                    <SelectItem value="ETF002">ETF002</SelectItem>
                    <SelectItem value="ETF003">ETF003</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={trainingFilter} onValueChange={setTrainingFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Training" />
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Trainings</SelectItem>
                    <SelectItem value="clockwise">Clockwise Checking</SelectItem>
                    <SelectItem value="defect">Defect Checking</SelectItem>
                    <SelectItem value="measurement">Measurement</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="completed" 
                    checked={completedOnly}
                    onCheckedChange={(checked) => setCompletedOnly(checked as boolean)}
                  />
                  <label htmlFor="completed" className="text-sm text-gray-300">
                    Successfully Completed
                  </label>
                </div>
              </div>
              
              {/* Calendar Button */}
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Calendar className="h-4 w-4 mr-2" />
                Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {stats?.totalEmployees.toLocaleString() || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Trainings Conducted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {stats?.totalTrainings || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Average Score Improvement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {stats?.averageScoreImprovement || 0}%
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Training Participation Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {stats?.trainingParticipationRate || 0}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrainingsByPlantChart data={trainingsByPlant} />
          <MonthlyScoreImprovementChart data={monthlyImprovement} />
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EmployeeDistributionChart data={employeeDistribution} />
          
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Employee Trainings</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-white">Employee ID</TableHead>
                    <TableHead className="text-white">Plant</TableHead>
                    <TableHead className="text-white">Training</TableHead>
                    <TableHead className="text-white">Status</TableHead>
                    <TableHead className="text-white">Pre-Score</TableHead>
                    <TableHead className="text-white">Post-Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employeeTrainings.map((training, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-white">{training.employeeId}</TableCell>
                      <TableCell className="text-white">{training.plant}</TableCell>
                      <TableCell className="text-white">{training.training}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            training.status === "Completed" ? "default" :
                            training.status === "In-progress" ? "secondary" : "destructive"
                          }
                        >
                          {training.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-white">{training.preScore}</TableCell>
                      <TableCell className="text-white">{training.postScore}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}