"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import { useEffect, useState } from "react";
import type { Dustbin } from "@/lib/types";
import { Polyline } from "@/components/polyline";
import type { OptimizeRoutesOutput } from "@/ai/flows/optimize-garbage-collection-routes";

type MapViewProps = {
  dustbins: Dustbin[];
  onMarkerClick: (dustbin: Dustbin) => void;
  selectedDustbin: Dustbin | null;
  optimizedRoute: OptimizeRoutesOutput['optimizedRoute'] | null;
};

const getPinColor = (fillLevel: number) => {
  if (fillLevel >= 80) return "/icons/pin-red.svg";
  if (fillLevel >= 50) return "/icons/pin-yellow.svg";
  return "/icons/pin-green.svg";
};

export function MapView({ dustbins, onMarkerClick, selectedDustbin, optimizedRoute }: MapViewProps) {
  const [apiKey, setApiKey] = useState<string | undefined>(undefined);

  useEffect(() => {
    // API key is now read from a client-side environment variable.
    // This avoids server/client mismatches.
    setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  }, []);

  if (apiKey === undefined) {
    // Show a loading state while waiting for the key
    return (
        <div className="flex h-full items-center justify-center bg-muted">
            <p>Loading map...</p>
        </div>
    );
  }

  if (!apiKey || apiKey === "YOUR_GOOGLE_MAPS_API_KEY") {
    return (
      <div className="flex h-full items-center justify-center bg-muted">
        <div className="text-center p-4">
          <h2 className="text-lg font-semibold">Google Maps API Key Missing</h2>
          <p className="text-muted-foreground">
            Please add your Google Maps API key to the `.env.local` file to display the map.
          </p>
        </div>
      </div>
    );
  }

  // A simple way to get the center of the map
  const center = dustbins.length > 0
    ? { lat: dustbins[0].location.lat, lng: dustbins[0].location.lng }
    : { lat: 34.052235, lng: -118.243683 };
    
  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={center}
        defaultZoom={14}
        mapId="ecotrack_map_light"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        {dustbins.map((dustbin) => (
          <AdvancedMarker
            key={dustbin.id}
            position={dustbin.location}
            onClick={() => onMarkerClick(dustbin)}
          >
             <img 
                src={getPinColor(dustbin.fillLevel)} 
                alt={`${dustbin.fillLevel}% full`} 
                width="32" 
                height="32" 
                className={`transition-transform duration-200 ${selectedDustbin?.id === dustbin.id ? 'scale-125' : 'scale-100'}`}
             />
          </AdvancedMarker>
        ))}

        {optimizedRoute && (
            <Polyline 
                path={optimizedRoute.map(stop => ({ lat: stop.latitude, lng: stop.longitude }))}
            />
        )}
      </Map>
    </APIProvider>
  );
}
