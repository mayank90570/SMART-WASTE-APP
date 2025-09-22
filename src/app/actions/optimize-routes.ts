"use server";

import { optimizeGarbageCollectionRoutes } from "@/ai/flows/optimize-garbage-collection-routes";
import { dustbins } from "@/lib/mock-data";
import type { OptimizeRoutesOutput } from "@/ai/flows/optimize-garbage-collection-routes";

export type ActionState = {
  data: OptimizeRoutesOutput | null;
  error: string | null;
  message: string;
};

export async function getOptimizedRoute(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const aiInput = {
      dustbins: dustbins.map(d => ({
        dustbinId: d.id,
        fillPercentage: d.fillLevel,
        latitude: d.location.lat,
        longitude: d.location.lng,
      })),
      truckCapacity: 1000, // Example capacity
      currentTruckLocationLat: 34.0522, // Example start location
      currentTruckLocationLon: -118.2437,
    };
    
    const result = await optimizeGarbageCollectionRoutes(aiInput);
    
    return {
      data: result,
      error: null,
      message: "Route optimized successfully.",
    };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      data: null,
      error: `AI call failed: ${errorMessage}`,
      message: "Failed to optimize route.",
    };
  }
}
