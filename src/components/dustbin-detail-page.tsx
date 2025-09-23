"use client";

import { useState, useEffect } from 'react';
import type { Dustbin, Complaint } from "@/lib/types";
import { MapView } from './map-view';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, CheckCircle, Trash2, Truck } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { addDays, format } from 'date-fns';
import { complaintsData as allComplaintsData } from '@/lib/mock-data';

const generateFillLevelData = () => {
    return Array.from({ length: 7 }, (_, i) => ({
        date: format(addDays(new Date(), i - 6), "MMM d"),
        fillLevel: Math.floor(Math.random() * 81) + 20, // Random fill level between 20 and 100
    }));
};

const chartConfig = {
  fillLevel: {
    label: "Fill Level (%)",
    color: "hsl(var(--primary))",
  },
};

type DustbinDetailPageProps = {
    dustbin: Dustbin;
    initialComplaints: Complaint[];
};

export function DustbinDetailPage({ dustbin, initialComplaints }: DustbinDetailPageProps) {
    const [complaints, setComplaints] = useState(initialComplaints);
    const { toast } = useToast();
    const fillLevelData = generateFillLevelData();

    // This effect ensures the component re-renders if the underlying mock data changes.
    useEffect(() => {
        setComplaints(allComplaintsData.filter(c => c.dustbinId === dustbin.id));
    }, [dustbin.id, initialComplaints]); // Dependency on initialComplaints to re-trigger if needed.

    const handleResolve = (complaintId: string) => {
        const complaintIndex = allComplaintsData.findIndex(c => c.id === complaintId);
        if (complaintIndex !== -1) {
            allComplaintsData[complaintIndex].status = 'Resolved';
        }

        // Force a re-render by creating a new array from the updated data
        setComplaints(allComplaintsData.filter(c => c.dustbinId === dustbin.id));
        
        toast({
            title: "Complaint Resolved",
            description: `Complaint ${complaintId} has been marked as resolved.`,
        });
    };

    const handleMarkOverflow = (complaintId: string) => {
        // This is a placeholder for a real API call.
        toast({
            variant: "destructive",
            title: "Marked as Overflowing",
            description: `Complaint ${complaintId} has been marked as high priority.`,
        });
    }

    const handleDispatchTruck = () => {
        toast({
            title: "Truck Dispatched",
            description: `A collection truck has been dispatched to Dustbin ${dustbin.id}.`,
        });
    };


    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
            <h1 className="text-3xl font-bold text-primary">Dustbin {dustbin.id}</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Location</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[400px]">
                            <MapView
                                dustbins={[dustbin]}
                                onMarkerClick={() => {}}
                                selectedDustbin={dustbin}
                                optimizedRoute={null}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Weekly Fill Level</CardTitle>
                            <CardDescription>Fill level percentage over the last 7 days.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                <BarChart data={fillLevelData} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis dataKey="date" tickLine={false} axisLine={false} />
                                    <YAxis unit="%" tickLine={false} axisLine={false} />
                                    <ChartTooltip content={<ChartTooltipContent />} />
                                    <Bar dataKey="fillLevel" fill="var(--color-fillLevel)" radius={4} />
                                </BarChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <Trash2 className="h-5 w-5" />
                                <span>Current Status</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-4xl font-bold">{dustbin.fillLevel}%</div>
                                <p className="text-muted-foreground">Current Fill Level</p>
                            </div>
                            {dustbin.fillLevel >= 80 && (
                                <Button onClick={handleDispatchTruck} className="w-full">
                                    <Truck className="mr-2 h-4 w-4" />
                                    Dispatch Truck
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Complaints</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {complaints.length > 0 ? (
                                complaints.map(c => (
                                    <div key={c.id} className="p-3 rounded-md border bg-muted/50 space-y-3">
                                        <div className="flex justify-between items-start">
                                            <p className="text-sm text-foreground/90">{c.complaint}</p>
                                            <Badge variant={c.status === 'Pending' ? 'destructive' : 'secondary'}>{c.status}</Badge>
                                        </div>
                                        {c.status === 'Pending' && (
                                            <div className="flex gap-2">
                                                <Button size="sm" onClick={() => handleResolve(c.id)}>
                                                    <CheckCircle className="mr-2 h-4 w-4"/>
                                                    Resolved
                                                </Button>
                                                <Button size="sm" variant="outline" onClick={() => handleMarkOverflow(c.id)}>
                                                     <AlertCircle className="mr-2 h-4 w-4"/>
                                                    Mark Overflow
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground text-center py-4">No complaints for this dustbin.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
