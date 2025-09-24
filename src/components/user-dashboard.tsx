"use client";

import { useState, useEffect, useRef } from "react";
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
import { currentUser, leaderboardData as initialLeaderboardData, complaintsData } from "@/lib/mock-data";
import { QrCode, Star, Trophy, Trash2, Send, Award, CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "./ui/input";
import { Alert, AlertTitle, AlertDescription } from "./ui/alert";

export function UserDashboard() {
  const { toast } = useToast();
  const [scans, setScans] = useState(currentUser.scansToday);
  const [points, setPoints] = useState(currentUser.points);
  const [leaderboard, setLeaderboard] = useState(initialLeaderboardData);
  const [fillLevel, setFillLevel] = useState<number | null>(null);
  
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [scanCompleted, setScanCompleted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [complaintText, setComplaintText] = useState("");


  useEffect(() => {
    // Set initial value on client only
    setFillLevel(Math.floor(Math.random() * 101));

    // Simulate real-time fill level updates
    const interval = setInterval(() => {
      setFillLevel(Math.floor(Math.random() * 101));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isScannerOpen) {
      const getCameraPermission = async () => {
        // Reset states
        setHasCameraPermission(null);
        setScanCompleted(false);

        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
           // Simulate scanning after 2 seconds
          setTimeout(() => {
            handleQrScan();
            setScanCompleted(true);
            if (videoRef.current && videoRef.current.srcObject) {
              const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
              tracks.forEach(track => track.stop());
              videoRef.current.srcObject = null;
            }
          }, 2000);

        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      };

      getCameraPermission();
    } else {
        // Cleanup when dialog is closed
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
            tracks.forEach(track => track.stop());
        }
    }
  }, [isScannerOpen]);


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
      
      setLeaderboard(prevLeaderboard => {
        const userIndex = prevLeaderboard.findIndex(item => item.household === 'Your Household');
        if (userIndex === -1) return prevLeaderboard; // Should not happen

        const updatedLeaderboard = [...prevLeaderboard];
        updatedLeaderboard[userIndex] = { ...updatedLeaderboard[userIndex], points: newPoints };

        // Re-sort and update ranks
        updatedLeaderboard.sort((a, b) => b.points - a.points);
        return updatedLeaderboard.map((item, index) => ({ ...item, rank: index + 1 }));
      });

      toast({
        title: "Scan Successful!",
        description: `You've earned 10 points. Total scans today: ${newScans}`,
      });
    }
  };

  const handleComplaintSubmit = () => {
     if (complaintText.trim() === "") {
      toast({
        variant: "destructive",
        title: "Empty Complaint",
        description: "Please describe the issue before submitting.",
      });
      return;
    }
    
    // In a real app, you'd likely get the nearest dustbin ID dynamically.
    const dustbinToComplain = "DB-002"; 
    
    const newComplaint = {
      id: `C-${Date.now()}`,
      dustbinId: dustbinToComplain,
      complaint: complaintText,
      status: 'Pending' as 'Pending' | 'Resolved',
    };
    
    // Update the shared mock data.
    complaintsData.push(newComplaint);
    
    setComplaintText("");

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
             <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                <DialogTrigger asChild>
                    <Button className="w-full">
                        <QrCode className="mr-2 h-4 w-4" /> Scan QR Code
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Scan QR Code</DialogTitle>
                         <DialogDescription>
                            {scanCompleted ? "Scan successful!" : "Position the dustbin's QR code within the frame."}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="relative flex items-center justify-center rounded-md border bg-muted aspect-video">
                       {scanCompleted ? (
                           <div className="flex flex-col items-center gap-4 text-center p-8">
                                <CheckCircle className="h-16 w-16 text-green-500"/>
                                <p className="text-lg font-medium">Now throw your waste</p>
                           </div>
                       ) : (
                            <>
                                <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted playsInline />
                                {hasCameraPermission === null && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                                        <p>Requesting camera access...</p>
                                    </div>
                                )}
                            </>
                       )}
                    </div>
                     {hasCameraPermission === false && (
                        <Alert variant="destructive">
                            <AlertTitle>Camera Access Denied</AlertTitle>
                            <AlertDescription>
                                Please enable camera permissions in your browser settings to use this feature.
                            </AlertDescription>
                        </Alert>
                    )}
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Close</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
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
                {leaderboard.map((item) => {
                  const avatar = PlaceHolderImages.find(img => img.id === item.avatarId);
                  return (
                    <TableRow key={item.household} className={item.household === 'Your Household' ? 'bg-accent/20' : ''}>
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
                        <Textarea 
                          id="complaint" 
                          placeholder="Please describe the issue in detail." 
                          rows={4} 
                          value={complaintText}
                          onChange={(e) => setComplaintText(e.target.value)}
                        />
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
