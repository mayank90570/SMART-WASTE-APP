"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { complaintsData as allComplaintsData, dustbins } from "@/lib/mock-data";
import { Send, FileText } from "lucide-react";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import type { Complaint } from "@/lib/types";

const getCurrentUserComplaints = () => {
    // This function filters the global list to get only the current user's complaints
    return allComplaintsData.filter(c => c.isCurrentUser);
}

export function UserComplaintsPage() {
  const { toast } = useToast();
  // State is now correctly initialized with only the user's complaints
  const [complaints, setComplaints] = useState<Complaint[]>(getCurrentUserComplaints());
  const [complaintText, setComplaintText] = useState("");
  const [selectedDustbin, setSelectedDustbin] = useState<string>('DB-002');
  
  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     if (complaintText.trim() === "") {
      toast({
        variant: "destructive",
        title: "Empty Complaint",
        description: "Please describe the issue before submitting.",
      });
      return;
    }
    
    const newComplaint: Complaint = {
      id: `C-${Date.now()}`,
      dustbinId: selectedDustbin,
      complaint: complaintText,
      status: 'Pending',
      isCurrentUser: true, // Ensures new complaints are marked as the user's
    };
    
    // Add to the master list
    allComplaintsData.unshift(newComplaint);
    
    // Update the local state with the filtered list
    setComplaints(getCurrentUserComplaints());
    setComplaintText("");

    toast({
      title: "Complaint Submitted",
      description: "Thank you for your feedback. We will look into it shortly.",
    });
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
            <FileText />
            <span>My Complaints</span>
        </h1>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
             <form onSubmit={handleComplaintSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Submit a New Complaint</CardTitle>
                        <CardDescription>Spotted an issue? Let us know.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <label htmlFor="dustbin-id">Dustbin</label>
                             <Select onValueChange={setSelectedDustbin} defaultValue={selectedDustbin}>
                                <SelectTrigger id="dustbin-id">
                                    <SelectValue placeholder="Select a dustbin" />
                                </SelectTrigger>
                                <SelectContent>
                                    {dustbins.map(d => (
                                        <SelectItem key={d.id} value={d.id}>{d.id} - {d.street}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                                <label htmlFor="complaint">Complaint Details</label>
                                <Textarea 
                                id="complaint" 
                                placeholder="Please describe the issue in detail." 
                                rows={4} 
                                value={complaintText}
                                onChange={(e) => setComplaintText(e.target.value)}
                                required
                                />
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button type="submit" className="w-full">
                            <Send className="mr-2 h-4 w-4" />
                            Submit Complaint
                        </Button>
                    </CardFooter>
                </Card>
             </form>
        </div>

        <div className="md:col-span-2">
           <Card>
            <CardHeader>
                <CardTitle>My Complaint History</CardTitle>
                <CardDescription>A list of your recently submitted complaints.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Dustbin ID</TableHead>
                    <TableHead>Complaint</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {complaints.length > 0 ? complaints.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.dustbinId}</TableCell>
                            <TableCell className="max-w-[300px] truncate">{item.complaint}</TableCell>
                            <TableCell className="text-right">
                               <Badge variant={item.status === 'Pending' ? 'destructive' : 'secondary'}>{item.status}</Badge>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">
                                You have not submitted any complaints yet.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
                </Table>
            </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
