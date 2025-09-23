"use client";

import { APIProvider, Map, AdvancedMarker, Pin, useMap } from "@vis.gl/react-google-maps";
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

const MapContent = ({ dustbins, onMarkerClick, selectedDustbin, optimizedRoute }: MapViewProps) => {
    const map = useMap();
    const [isMapReady, setIsMapReady] = useState(false);

    useEffect(() => {
        if (map) {
            // Give the map a moment to be fully interactive
            const timer = setTimeout(() => setIsMapReady(true), 100);
            return () => clearTimeout(timer);
        }
    }, [map]);


    return (
        <>
            {isMapReady && dustbins.map((dustbin) => (
              <AdvancedMarker
                key={dustbin.id}
                position={dustbin.location}
                onClick={() => onMarkerClick(dustbin)}
              >
                <Pin
                    background={dustbin.fillLevel >= 80 ? '#ef4444' : dustbin.fillLevel >= 50 ? '#f59e0b' : '#22c55e'}
                    borderColor={dustbin.fillLevel >= 80 ? '#dc2626' : dustbin.fillLevel >= 50 ? '#d97706' : '#16a34a'}
                    glyphColor={"#FFFFFF"}
                    scale={selectedDustbin?.id === dustbin.id ? 1.2 : 1}
                 />
              </AdvancedMarker>
            ))}

            {isMapReady && optimizedRoute && (
                <Polyline
                    path={optimizedRoute.map(stop => ({ lat: stop.latitude, lng: stop.longitude }))}
                />
            )}
        </>
    )
}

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

  const center = dustbins.length > 0
    ? { lat: dustbins[0].location.lat, lng: dustbins[0].location.lng }
    : { lat: 34.052235, lng: -118.243683 };

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        center={center}
        zoom={15}
        mapId="ecotrack_map_light"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        <MapContent
            dustbins={dustbins}
            onMarkerClick={onMarkerClick}
            selectedDustbin={selectedDustbin}
            optimizedRoute={optimizedRoute}
        />
      </Map>
    </APIProvider>
  );
}
