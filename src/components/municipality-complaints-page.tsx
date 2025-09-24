"use client";

import { useState } from 'react';
import { complaintsData as allComplaintsData } from '@/lib/mock-data';
import type { Complaint } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { FileText, CheckCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function MunicipalityComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>(allComplaintsData);
    const [statusFilter, setStatusFilter] = useState('All');
    const { toast } = useToast();

    const handleResolve = (complaintId: string) => {
        // Find the complaint in the master data list and update its status
        const complaintIndex = allComplaintsData.findIndex(c => c.id === complaintId);
        if (complaintIndex !== -1) {
            allComplaintsData[complaintIndex].status = 'Resolved';
        }
        
        // Create a new array to force a state update and re-render
        setComplaints([...allComplaintsData]);

        toast({
            title: "Complaint Resolved",
            description: `Complaint ${complaintId} has been marked as resolved.`,
        });
    };

    const filteredComplaints = complaints.filter(c => 
        statusFilter === 'All' || c.status === statusFilter
    );

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
                    <FileText />
                    <span>Complaint Management</span>
                </h1>
                <div className="w-full sm:w-auto">
                    <Select onValueChange={setStatusFilter} defaultValue="All">
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="All">All Statuses</SelectItem>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Submitted Complaints</CardTitle>
                    <CardDescription>Review and manage all user-submitted complaints.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Dustbin ID</TableHead>
                                <TableHead>Complaint</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredComplaints.length > 0 ? filteredComplaints.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.dustbinId}</TableCell>
                                    <TableCell className="max-w-xs truncate">{item.complaint}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Pending' ? 'destructive' : 'secondary'}>{item.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {item.status === 'Pending' && (
                                            <Button size="sm" onClick={() => handleResolve(item.id)}>
                                                <CheckCircle className="mr-2 h-4 w-4" />
                                                Mark as Resolved
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center h-24">
                                        No complaints found for the selected filter.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
