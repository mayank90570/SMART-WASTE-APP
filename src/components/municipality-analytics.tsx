"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { analyticsData } from "@/lib/mock-data";
import { format } from 'date-fns';

const weeklyChartConfig = {
  "Waste Collected": {
    label: "Waste (kg)",
    color: "hsl(var(--primary))",
  },
};

const compositionChartConfig = {
    "Wet Waste": { label: "Wet Waste", color: "hsl(var(--chart-3))" },
    "Dry Waste": { label: "Dry Waste", color: "hsl(var(--chart-5))" },
};

export function MunicipalityAnalytics() {
  const weeklyData = analyticsData.dailyCollection.map(d => ({
    ...d,
    date: format(new Date(d.date), 'MMM d'),
  }));
  const compositionData = analyticsData.wasteComposition;
  const totalWaste = compositionData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Weekly Waste Collection</CardTitle>
          <CardDescription>Total waste collected over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={weeklyChartConfig} className="h-[250px] w-full">
            <BarChart data={weeklyData} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis unit="kg" tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="Waste Collected" fill="var(--color-Waste Collected)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Waste Composition</CardTitle>
          <CardDescription>Breakdown of wet vs. dry waste.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
            <ChartContainer config={compositionChartConfig} className="h-[250px] w-full aspect-square">
                 <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={compositionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                       {compositionData.map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={`var(--color-${entry.name.replace(/ /g, "-")})`} />
                      ))}
                    </Pie>
                </PieChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
