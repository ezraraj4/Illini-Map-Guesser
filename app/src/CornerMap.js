// src/CornerMap.js
import { useEffect, useRef, useState } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

import "./CornerMap.css"

export default function CornerMap({ onPick }) {
  const mapRef = useRef(null);
  const [marker, setMarker] = useState(null);
  const mapInstanceRef = useRef(null);
  const markerInstanceRef = useRef(null);
  const MarkerCtorRef = useRef(null);

  useEffect(() => {
    async function init() {
      try {
        setOptions({
          apiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
          version: "weekly",
        });

        const { Map } = await importLibrary("maps");
        const { Marker } = await importLibrary("marker");
        MarkerCtorRef.current = Marker;

        const map = new Map(mapRef.current, {
          center: { lat: 40.10455, lng: -88.22948 },
          zoom: 14,
          streetViewControl: false,
          streetView: null,
        });
        mapInstanceRef.current = map;

        map.addListener("click", (event) => {
          const lat = event.latLng.lat();
          const lng = event.latLng.lng();
          const next = { lat, lng };
          setMarker(next);
          onPick?.(next);
        });
      } catch (e) {
        console.error("CornerMap init failed:", e);
      }
    }
    init();
  }, [onPick]);

  useEffect(() => {
    if (
      marker &&
      mapInstanceRef.current &&
      MarkerCtorRef.current
    ) {
      if (markerInstanceRef.current) {
        markerInstanceRef.current.setMap(null);
      }
      markerInstanceRef.current = new MarkerCtorRef.current({
        position: marker,
        map: mapInstanceRef.current,
      });
    }
  }, [marker]);

  return (
    <div className="CornerMap"
      ref={mapRef}
    />
  );
}
