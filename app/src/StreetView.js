// src/StreetView.js
import { useEffect, useRef } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

export default function StreetView({ initialPosition, onHeadingChange }) { // ⭐ added onHeadingChange
  const panoRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    let pano;

    async function init() {
      try {
        setOptions({
          apiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
          version: "weekly",
        });

        const { StreetViewPanorama } = await importLibrary("streetView");
        if (!isMounted) return;

        pano = new StreetViewPanorama(panoRef.current, {
          position: initialPosition,
          pov: { heading: 105, pitch: 0 },
          zoom: 1,
          showRoadLabels: false,
          addressControl: false,
        });

        // ⭐ send initial heading up to the parent
        const initialPov = pano.getPov();
        onHeadingChange?.(initialPov?.heading ?? 0);

        // ⭐ update heading whenever POV changes (user rotates)
        pano.addListener("pov_changed", () => {
          const pov = pano.getPov();
          onHeadingChange?.(pov?.heading ?? 0);
        });
      } catch (e) {
        console.error("StreetView init failed:", e);
      }
    }

    init();
    return () => {
      isMounted = false;
    };
  }, [initialPosition, onHeadingChange]); // ⭐ include onHeadingChange

  return <div ref={panoRef} style={{ height: "100vh", width: "100vw" }} />;
}
