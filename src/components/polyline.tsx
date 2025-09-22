"use client";

import { useMap } from "@vis.gl/react-google-maps";
import { useEffect, useState } from "react";

type PolylineProps = {
  path: google.maps.LatLngLiteral[];
};

export const Polyline = ({ path }: PolylineProps) => {
  const map = useMap();
  const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;

    // Create a new polyline if it doesn't exist
    if (!polyline) {
      const newPolyline = new google.maps.Polyline({
        path,
        geodesic: true,
        strokeColor: "#FF0000", // Red color for the route
        strokeOpacity: 1.0,
        strokeWeight: 2,
      });
      setPolyline(newPolyline);
    } else {
      // Update existing polyline
      polyline.setPath(path);
    }
  }, [map, path, polyline]);

  useEffect(() => {
    if (polyline) {
      polyline.setMap(map);
    }
    // Cleanup function to remove polyline when component unmounts
    return () => {
      if (polyline) {
        polyline.setMap(null);
      }
    };
  }, [map, polyline]);

  return null; // This component does not render anything itself
};
