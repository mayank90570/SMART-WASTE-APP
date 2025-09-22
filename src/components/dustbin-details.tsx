import type { Dustbin } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatDistanceToNow } from "date-fns";
import { MapPin, AlertCircle, Clock, Trash2 } from "lucide-react";

type DustbinDetailsProps = {
  dustbin: Dustbin | null;
};

export function DustbinDetails({ dustbin }: DustbinDetailsProps) {
  if (!dustbin) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p>Click a dustbin on the map to see its details.</p>
      </div>
    );
  }

  const isOverflowing = dustbin.fillLevel >= 80;

  return (
    <div className="p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Dustbin {dustbin.id}</span>
            {isOverflowing && <AlertCircle className="h-5 w-5 text-destructive" />}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{dustbin.street}</span>
          </div>

          <div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-sm font-medium">Fill Level</span>
              <span className={`text-lg font-bold ${isOverflowing ? 'text-destructive' : ''}`}>{dustbin.fillLevel}%</span>
            </div>
            <Progress value={dustbin.fillLevel} className={isOverflowing ? '[&>div]:bg-destructive' : ''} />
          </div>

          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-4 w-4"/>Last Collection</span>
              <span>{formatDistanceToNow(new Date(dustbin.lastCollection), { addSuffix: true })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center gap-2"><Trash2 className="h-4 w-4"/>Wet/Dry Ratio</span>
              <span>{dustbin.waste.wet}% / {dustbin.waste.dry}%</span>
            </div>
             <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center gap-2"><AlertCircle className="h-4 w-4"/>Pending Complaints</span>
              <span>{dustbin.complaints}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
