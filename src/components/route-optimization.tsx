"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { getOptimizedRoute, type ActionState } from "@/app/actions/optimize-routes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Zap, Route, Clock, Trash } from "lucide-react";
import type { OptimizeRoutesOutput } from "@/ai/flows/optimize-garbage-collection-routes";

const initialState: ActionState = {
  data: null,
  error: null,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Optimizing...
        </>
      ) : (
        <>
          <Zap className="mr-2 h-4 w-4" />
          Generate Optimized Route
        </>
      )}
    </Button>
  );
}

type RouteOptimizationProps = {
    onRouteGenerated: (route: OptimizeRoutesOutput['optimizedRoute'] | null) => void;
}

export function RouteOptimization({ onRouteGenerated }: RouteOptimizationProps) {
  const [state, formAction] = useActionState(getOptimizedRoute, initialState);

  useEffect(() => {
    if (state.data) {
        onRouteGenerated(state.data.optimizedRoute);
    } else {
        onRouteGenerated(null);
    }
  }, [state.data, onRouteGenerated]);

  return (
    <div className="p-4">
      <Card>
        <CardHeader>
          <CardTitle>AI Route Planner</CardTitle>
          <CardDescription>
            Let our AI assistant generate the most efficient collection route based on current dustbin fill levels and locations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <SubmitButton />
          </form>
        </CardContent>
        {state.error && (
            <CardFooter>
                <p className="text-sm text-destructive">{state.error}</p>
            </CardFooter>
        )}
      </Card>
      
      {state.data && (
        <Card className="mt-4">
            <CardHeader>
                <CardTitle>Optimized Route</CardTitle>
                <div className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    <div className="flex items-center gap-1.5">
                        <Route className="h-4 w-4"/> 
                        <span>{state.data.optimizedRoute.length} Stops</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4"/>
                        <span>{state.data.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Trash className="h-4 w-4"/>
                        <span>{state.data.totalWasteCollected} kg collected</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <p className="font-semibold text-sm">Collection Order:</p>
                    <ul className="space-y-2">
                        {state.data.optimizedRoute.map((stop, index) => (
                            <li key={stop.dustbinId} className="flex items-center gap-4 text-sm">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</div>
                                <div className="flex-1">
                                    <p className="font-medium">Dustbin {stop.dustbinId}</p>
                                    <p className="text-muted-foreground">{stop.fillPercentage}% full</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
