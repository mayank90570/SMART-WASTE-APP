"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Pie, PieChart, Cell } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { analyticsData } from "@/lib/mock-data"

const chartConfig = {
  "Overflows": {
    label: "Overflows",
    color: "hsl(var(--accent))",
  },
  "Complaints": {
    label: "Complaints",
    color: "hsl(var(--destructive))",
  },
}

export function AnalyticsCharts() {
  return (
    <div className="p-4 grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Daily Incidents</CardTitle>
          <CardDescription>Overflows and complaints over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={analyticsData.dailyStats}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { day: "numeric", month: "short" })}
                />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="Overflows" fill="var(--color-Overflows)" radius={4} />
                <Bar dataKey="Complaints" fill="var(--color-Complaints)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Waste Composition</CardTitle>
          <CardDescription>Total wet vs. dry waste collected this month.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
            <ChartContainer config={{}} className="h-[200px] w-full max-w-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                        <Pie data={analyticsData.wasteComposition} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={5}>
                             {analyticsData.wasteComposition.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
