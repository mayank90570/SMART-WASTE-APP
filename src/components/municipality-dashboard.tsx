"use client";

import { useState } from "react";
import { dustbins as initialDustbins, complaintsData as initialComplaints } from "@/lib/mock-data";
import type { Dustbin, Complaint } from "@/lib/types";
import type { OptimizeRoutesOutput } from "@/ai/flows/optimize-garbage-collection-routes";
import { MapView } from "@/components/map-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DustbinDetails } from "@/components/dustbin-details";
import { RouteOptimization } from "@/components/route-optimization";
import { AnalyticsCharts } from "@/components/analytics-charts";

export function MunicipalityDashboard() {
  const [dustbins] = useState<Dustbin[]>(initialDustbins);
  const [selectedDustbin, setSelectedDustbin] = useState<Dustbin | null>(initialDustbins[0] || null);
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [optimizedRoute, setOptimizedRoute] = useState<OptimizeRoutesOutput['optimizedRoute'] | null>(null);

  const handleResolveComplaint = (complaintId: string) => {
    setComplaints(prevComplaints =>
      prevComplaints.map(c =>
        c.id === complaintId ? { ...c, status: 'Resolved' } : c
      )
    );
  };

  const handleSelectDustbin = (dustbin: Dustbin) => {
    setSelectedDustbin(dustbin);
  };
  
  return (
    <div className="flex h-[calc(100vh-4rem)] border-t">
      <div className="w-full max-w-sm flex-shrink-0 border-r bg-card/50 overflow-y-auto">
        <Tabs defaultValue="details" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-3 m-2">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="ai-route">AI Route</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>
          <div className="flex-1 overflow-y-auto">
            <TabsContent value="details">
              <DustbinDetails 
                dustbin={selectedDustbin}
                complaints={complaints.filter(c => c.dustbinId === selectedDustbin?.id)}
                onResolveComplaint={handleResolveComplaint}
              />
            </TabsContent>
            <TabsContent value="ai-route">
              <RouteOptimization onRouteGenerated={setOptimizedRoute} />
            </TabsContent>
            <TabsContent value="analytics">
                <AnalyticsCharts />
            </TabsContent>
          </div>
        </Tabs>
      </div>
      <div className="flex-1 relative">
        <MapView 
          dustbins={dustbins}
          onMarkerClick={handleSelectDustbin}
          selectedDustbin={selectedDustbin}
          optimizedRoute={optimizedRoute}
        />
      </div>
    </div>
  );
}
