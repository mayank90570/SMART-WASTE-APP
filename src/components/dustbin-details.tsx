import type { Dustbin, Complaint } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatDistanceToNow } from "date-fns";
import { MapPin, AlertCircle, Clock, Trash2, Truck, MessageSquare, CheckCircle, History } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "./ui/badge";
import { useState } from "react";

type DustbinDetailsProps = {
  dustbin: Dustbin | null;
  complaints: Complaint[];
  onResolveComplaint: (complaintId: string) => void;
};

export function DustbinDetails({ dustbin, complaints, onResolveComplaint }: DustbinDetailsProps) {
  const { toast } = useToast();
  const [_, setForceRender] = useState(0);

  if (!dustbin) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p>Click a dustbin on the map to see its details.</p>
      </div>
    );
  }

  const handleDispatch = () => {
    toast({
      title: "Truck Dispatched",
      description: `A collection truck has been dispatched to Dustbin ${dustbin.id}.`,
    });
  }

  const handleResolve = (complaintId: string) => {
    onResolveComplaint(complaintId);
    toast({
      title: "Complaint Resolved",
      description: "The complaint has been marked as resolved.",
    });
    // This is a workaround to force a re-render as the parent state update might not be enough
    // if the dustbin object itself doesn't change.
    setForceRender(Math.random()); 
  };

  const isOverflowing = dustbin.fillLevel >= 80;
  const dustbinComplaints = complaints.filter(c => c.dustbinId === dustbin.id);

  return (
    <div className="p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Dustbin {dustbin.id}</span>
            {isOverflowing && <AlertCircle className="h-5 w-5 text-destructive" />}
          </CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
            <MapPin className="h-4 w-4" />
            <span>{dustbin.street}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-sm font-medium">Fill Level</span>
              <span className={`text-lg font-bold ${isOverflowing ? 'text-destructive' : ''}`}>{dustbin.fillLevel}%</span>
            </div>
            <Progress value={dustbin.fillLevel} className={isOverflowing ? '[&>div]:bg-destructive' : ''} />
          </div>
        </CardContent>
        <CardFooter>
            <Button className="w-full" onClick={handleDispatch}>
                <Truck className="mr-2 h-4 w-4" />
                Dispatch Truck
            </Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2 text-xl">
            <History className="h-5 w-5" />
            <span>History</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="text-sm space-y-2">
                 <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4"/>Last Collection</span>
                    <span>{formatDistanceToNow(new Date(dustbin.lastCollection), { addSuffix: true })}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-2"><Trash2 className="h-4 w-4"/>Wet/Dry Ratio</span>
                    <span>{dustbin.waste.wet}% / {dustbin.waste.dry}%</span>
                </div>
            </div>
             <div className="border-t pt-4">
                 <h4 className="font-medium flex items-center gap-2 mb-3">
                    <MessageSquare className="h-5 w-5" />
                    <span>Complaints ({dustbinComplaints.length})</span>
                </h4>
                {dustbinComplaints.length > 0 ? (
                    <div className="space-y-4">
                    {dustbinComplaints.map(c => (
                        <div key={c.id} className="p-3 rounded-md border bg-muted/50">
                            <div className="flex justify-between items-start">
                                <p className="text-sm text-foreground/90 mb-2">{c.complaint}</p>
                                <Badge variant={c.status === 'Pending' ? 'destructive' : 'secondary'}>{c.status}</Badge>
                            </div>
                        
                            {c.status === 'Pending' && (
                                <Button size="sm" variant="outline" onClick={() => handleResolve(c.id)}>
                                    <CheckCircle className="mr-2 h-4 w-4"/>
                                    Mark as Resolved
                                </Button>
                            )}
                        </div>
                    ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground text-center py-2">No complaints for this dustbin.</p>
                )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
