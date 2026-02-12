/* global google */

// src/ScorePage.jsx
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { scoreFromDistanceKm, getDifficultyConfig } from "./scoring";
import Confetti from "react-confetti";
import { useEffect, useRef } from "react";
import "./Home.css";

// Safe helpers
const isNum = (v) => Number.isFinite(v);
const toNum = (v) => (v == null ? NaN : Number(v));
const fmt6 = (v) => (isNum(v) ? v.toFixed(6) : "—");

function hasLatLng(obj) {
  return obj && isNum(toNum(obj.lat)) && isNum(toNum(obj.lng));
}

function haversineKm(a, b) {
  const lat1 = toNum(a.lat), lng1 = toNum(a.lng);
  const lat2 = toNum(b.lat), lng2 = toNum(b.lng);
  if (!isNum(lat1) || !isNum(lng1) || !isNum(lat2) || !isNum(lng2)) return NaN;

  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
}

export default function ScorePage() {
  const { state } = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const target = state?.target ?? null;
  const guess = state?.guess ?? null;
  const difficultyName = state?.difficulty || params.get("difficulty") || "medium";
  const cfg = getDifficultyConfig(difficultyName);

  const goodTarget = hasLatLng(target);
  const goodGuess = hasLatLng(guess);
  const distanceKm = goodTarget && goodGuess ? haversineKm(target, guess) : NaN;
  const score = isNum(distanceKm) ? scoreFromDistanceKm(distanceKm, cfg) : null;

  const mapRef = useRef(null);

  useEffect(() => {
    if (!goodTarget || !goodGuess) return;

    // Only load script if it isn't already loaded
    if (!window.google || !window.google.maps) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=`+process.env.REACT_APP_GOOGLE_MAPS_API_KEY + `&libraries=geometry`;
      script.async = true;
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }

    function initMap() {
      if (!mapRef.current) return;

      const google = window.google;

      const t = new google.maps.LatLng(target.lat, target.lng);
      const g = new google.maps.LatLng(guess.lat, guess.lng);

      const map = new google.maps.Map(mapRef.current, {
        mapTypeId: "terrain",
      });

      // Markers
      new google.maps.Marker({ position: g, map, label: "G", title: "Your Guess" });
      new google.maps.Marker({ position: t, map, label: "A", title: "Actual Location" });

      // Line between points
      new google.maps.Polyline({
        path: [g, t],
        map,
        strokeColor: "#4285F4",
        strokeOpacity: 1.0,
        strokeWeight: 3,
      });

      // Auto-fit
      const bounds = new google.maps.LatLngBounds();
      bounds.extend(g);
      bounds.extend(t);
      map.fitBounds(bounds);
    }
  }, [goodTarget, goodGuess, target, guess]);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      {isNum(score) && score >= 700 && <Confetti />}
      <h1 style={{ marginTop: 0 }}>
        {isNum(distanceKm) ? `Your score is ${score}` : "Missing round data"}
      </h1>

      {isNum(distanceKm) ? (
        <>
          <p>
            Difficulty: <code>{difficultyName}</code> &nbsp;|&nbsp; Distance:{" "}
            {distanceKm.toFixed(2)} km
          </p>

          <div style={{ marginTop: 12, lineHeight: 1.6 }}>
            <div>
              <strong>Target</strong>
              {target?.name ? ` (${target.name})` : ""}: lat {fmt6(toNum(target?.lat))}, lng{" "}
              {fmt6(toNum(target?.lng))}
            </div>
            <div>
              <strong>Your pin</strong>: lat {fmt6(toNum(guess?.lat))}, lng {fmt6(toNum(guess?.lng))}
            </div>

            <div
              ref={mapRef}
              style={{
                width: "50%",
                height: "250px",
                margin: "20px auto",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
              }}
            />
            
            <div className="overlay">
              <nav className="button-group">
                <button onClick={() => navigate("/GameScene")}>Play Again</button>
                <button onClick={() => navigate("/")}>Home</button>
              </nav>
            </div>
          </div>
        </>
      ) : (
        <>
          <p>We didn’t get valid coordinates. This can happen if:</p>
          <ul>
            <li>You refreshed on <code>/Score</code> (state is lost on refresh).</li>
            <li>The submit was clicked before dropping a pin.</li>
          </ul>
          <div className="overlay">
              <nav className="button-group">
                <button onClick={() => navigate("/GameScene")}>Play Again</button>
                <button onClick={() => navigate("/")}>Home</button>
              </nav>
            </div>
        </>
      )}
    </div>
  );
}