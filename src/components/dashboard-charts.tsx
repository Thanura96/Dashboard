"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts"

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

const COLORS = {
  clockwiseChecking: '#8b5cf6', // Purple
  defectChecking: '#3b82f6',   // Blue
  measurement: '#06b6d4',        // Cyan
}

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#84cc16']

export function TrainingsByPlantChart({ data }: { data: TrainingsByPlantData[] }) {
  const chartConfig = {
    clockwiseChecking: {
      label: "Clockwise Checking",
      color: COLORS.clockwiseChecking,
    },
    defectChecking: {
      label: "Defect Checking", 
      color: COLORS.defectChecking,
    },
    measurement: {
      label: "Measurement",
      color: COLORS.measurement,
    },
  }

  return (
    <Card className="bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-white">Trainings by Plant</CardTitle>
      </CardHeader>
      <CardContent>
        
        <ChartContainer
          config={chartConfig}
          className="h-[300px] w-full"
        >
          <BarChart 
            data={data} 
            layout="horizontal"
            width={500}
            height={300}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              type="number" 
              domain={[0, 'dataMax']} 
              tickCount={5}
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis 
              dataKey="plant" 
              type="category" 
              width={60}
              stroke="#9CA3AF"
              fontSize={12}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar 
              dataKey="clockwiseChecking" 
              stackId="a" 
              fill={COLORS.clockwiseChecking}
              name="Clockwise Checking"
            />
            <Bar 
              dataKey="defectChecking" 
              stackId="a" 
              fill={COLORS.defectChecking}
              name="Defect Checking"
            />
            <Bar 
              dataKey="measurement" 
              stackId="a" 
              fill={COLORS.measurement}
              name="Measurement"
            />
          </BarChart>
        </ChartContainer>
        
        {/* Legend */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.clockwiseChecking }}></div>
            <span className="text-sm text-gray-300">Clockwise Checking</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.defectChecking }}></div>
            <span className="text-sm text-gray-300">Defect Checking</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.measurement }}></div>
            <span className="text-sm text-gray-300">Measurement</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function MonthlyScoreImprovementChart({ data }: { data: MonthlyScoreData[] }) {
  const chartConfig = {
    improvement: {
      label: "Score Improvement (%)",
      color: "#8b5cf6",
    },
  }

  return (
    <Card className="bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-white">Monthly Score Improvement</CardTitle>
        <CardDescription className="text-sm text-gray-400">
          Average Score Improvement 6 reses
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px]"
        >
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#6b7280' }}
            />
            <YAxis 
              domain={[5, 25]} 
              tickCount={5}
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#6b7280' }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line 
              type="monotone" 
              dataKey="improvement" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function EmployeeDistributionChart({ data }: { data: EmployeeDistributionData[] }) {
  const chartConfig = {
    count: {
      label: "Employee Count",
    },
  }

  return (
    <Card className="bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-white">Employee Distribution by Plant</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="w-1/2">
            <ChartContainer config={chartConfig} className="h-[250px]">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="count"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </div>
          
          <div className="w-1/2 pl-4">
            <div className="space-y-2">
              {data.map((item, index) => (
                <div key={item.plant} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                    ></div>
                    <span className="text-sm text-gray-300">{item.plant}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-white">{item.count}</div>
                    <div className="text-xs text-gray-400">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}