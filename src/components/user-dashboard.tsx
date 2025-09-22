"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { currentUser, leaderboardData } from "@/lib/mock-data";
import { QrCode, Star, Trophy, Trash2, Send, Award } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "./ui/input";

export function UserDashboard() {
  const { toast } = useToast();
  const [scans, setScans] = useState(currentUser.scansToday);
  const [points, setPoints] = useState(currentUser.points);
  const [fillLevel, setFillLevel] = useState<number | null>(null);

  useEffect(() => {
    // Set initial value on client only
    setFillLevel(Math.floor(Math.random() * 101));

    // Simulate real-time fill level updates
    const interval = setInterval(() => {
      setFillLevel(Math.floor(Math.random() * 101));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleQrScan = () => {
    if (scans >= 2) {
      toast({
        variant: "destructive",
        title: "Daily Limit Reached",
        description: "You can only scan twice per day. Try again tomorrow!",
      });
    } else {
      const newScans = scans + 1;
      const newPoints = points + 10;
      setScans(newScans);
      setPoints(newPoints);
      toast({
        title: "Scan Successful!",
        description: `You've earned 10 points. Total scans today: ${newScans}`,
      });
    }
  };

  const handleComplaintSubmit = () => {
     toast({
        title: "Complaint Submitted",
        description: "Thank you for your feedback. We will look into it shortly.",
      });
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Nearest Dustbin Fill Level
            </CardTitle>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fillLevel !== null ? `${fillLevel}%` : 'Loading...'}</div>
            <p className="text-xs text-muted-foreground">
              DB-002 on 456 Oak Ave
            </p>
            {fillLevel !== null && <Progress value={fillLevel} className="mt-4" />}
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Points</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{points}</div>
            <p className="text-xs text-muted-foreground">
              +10 points for each QR scan
            </p>
          </CardContent>
        </Card>

        <Card className="flex flex-col lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Attendance</CardTitle>
            <QrCode className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="text-2xl font-bold">{scans} / 2 Scans</div>
             <p className="text-xs text-muted-foreground">
              Scan a dustbin's QR code to mark attendance.
            </p>
          </CardContent>
           <div className="p-6 pt-0">
             <Button className="w-full" onClick={handleQrScan}>
              <QrCode className="mr-2 h-4 w-4" /> Scan QR Code
            </Button>
           </div>
        </Card>
        
        <Card className="md:col-span-2 lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
               <Trophy className="h-5 w-5 text-accent" />
              <CardTitle>Household Leaderboard</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Rank</TableHead>
                  <TableHead>Household</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboardData.map((item) => {
                  const avatar = PlaceHolderImages.find(img => img.id === item.avatarId);
                  return (
                    <TableRow key={item.rank} className={item.household === 'Your Household' ? 'bg-accent/20' : ''}>
                      <TableCell className="font-medium">{item.rank}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                           <Avatar className="h-8 w-8">
                            {avatar && <AvatarImage src={avatar.imageUrl} />}
                            <AvatarFallback>{item.household.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{item.household}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{item.points}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
           <CardHeader>
             <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <CardTitle>Rewards</CardTitle>
             </div>
            <CardDescription>Redeem your points for exciting rewards!</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="text-center text-muted-foreground p-4">
                 <p>More rewards coming soon!</p>
             </div>
          </CardContent>
          <div className="p-6 pt-0">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full">
                  <Send className="mr-2 h-4 w-4" /> Submit a Complaint
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit a Complaint</DialogTitle>
                  <DialogDescription>
                    Spotted an issue? Let us know. The dustbin ID is pre-filled for you.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                   <div className="grid gap-2">
                       <label htmlFor="dustbin-id">Dustbin ID</label>
                       <Input id="dustbin-id" defaultValue="DB-002" readOnly />
                   </div>
                   <div className="grid gap-2">
                        <label htmlFor="complaint">Complaint Details</label>
                        <Textarea id="complaint" placeholder="Please describe the issue in detail." rows={4} />
                   </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="submit" onClick={handleComplaintSubmit}>Submit Complaint</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
           </div>
        </Card>
      </div>
    </div>
  );
}
