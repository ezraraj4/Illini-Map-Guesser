// src/GameScene.js
import { useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import StreetView from "./StreetView";
import CornerMap from "./CornerMap";
import { pickRandomLocation } from "./locations";

// helper to turn heading (degrees) into a compass label
function headingToDirection(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const normalized = ((deg % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;
  return dirs[index];
}

export default function GameScene() {
  const navigate = useNavigate();
  const [guess, setGuess] = useState(null);
  const target = useMemo(() => pickRandomLocation(), []);
  const DIFFICULTY_NAME = "hard"; // easy | medium | hard | insane

  const initialPos = useMemo(
    () => ({ lat: target.lat, lng: target.lng }),
    [target]
  );

  // track current camera heading from StreetView
  const [heading, setHeading] = useState(0);

  // key used to force StreetView to remount when reset
  const [resetKey, setResetKey] = useState(0);

  const handleHeadingChange = useCallback((newHeading) => {
    setHeading(newHeading ?? 0);
  }, []);

  const handleSubmit = () => {
    if (!guess) return;
    navigate(`/Score?difficulty=${DIFFICULTY_NAME}`, {
      state: { target, guess, difficulty: DIFFICULTY_NAME },
    });
  };

  // compass labels based on heading
  const centerDir = headingToDirection(heading); // middle label
  const leftDir = headingToDirection(heading - 45); // left label
  const rightDir = headingToDirection(heading + 45); // right label

  return (
    <div>
      {/* Home button */}
      <button
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 2100,
          padding: "10px 20px",
        }}
        onClick={() => navigate("/")}
      >
        Home
      </button>

      {/* COMPASS BAR AT TOP CENTER */}
      <div
        style={{
          position: "absolute",
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2100,
        }}
      >
        <div
          style={{
            minWidth: 320,
            height: 32,
            padding: "0 16px",
            borderRadius: 9999,
            background:
              "linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.85), rgba(0,0,0,0.75))",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "white",
            fontSize: 12,
            letterSpacing: 2,
          }}
        >
          {/* left label */}
          <span style={{ opacity: 0.8 }}>{leftDir}</span>

          {/* tick marks bar */}
          <div
            style={{
              position: "relative",
              flex: 1,
              margin: "0 12px",
              height: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* center tick */}
            <div
              style={{
                position: "absolute",
                top: 0,
                width: 2,
                height: 18,
                backgroundColor: "white",
                opacity: 0.8,
              }}
            />
            {/* small ticks just for look */}
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 1,
                    height: i === 7 ? 14 : 8,
                    backgroundColor: "white",
                    opacity: i === 7 ? 0.7 : 0.35,
                  }}
                />
              ))}
            </div>

            {/* current direction in center (like NW / NE) */}
            <div
              style={{
                position: "absolute",
                top: 1,
                fontWeight: "bold",
                fontSize: 14,
                textShadow: "0 0 4px rgba(0,0,0,0.7)",
              }}
            >
              {centerDir}
            </div>
          </div>

          {/* right label */}
          <span style={{ opacity: 0.8 }}>{rightDir}</span>
        </div>
      </div>

      {/* Street View with heading callback and reset support */}
      <StreetView
        key={resetKey}
        initialPosition={initialPos}
        onHeadingChange={handleHeadingChange}
      />

      {/* Corner map + reset + submit */}
      <div
        style={{
          position: "absolute",
          bottom: "12px",
          right: "12px",
          zIndex: 2000,
          padding: 0,
        }}
      >
        <CornerMap onPick={setGuess} />

        <div style={{ marginTop: 8, textAlign: "right" }}>
          {/* Reset button – to the left of Submit Guess */}
          <button
            onClick={() => setResetKey((k) => k + 1)}
            style={{
              padding: "8px 14px",
              width: "120px",
              marginRight: "8px",
              cursor: "pointer",
            }}
            title="Reset Street View to starting position"
          >
            Reset View
          </button>

          {/* Submit Guess */}
          <button
            onClick={handleSubmit}
            disabled={!guess}
            style={{
              padding: "8px 14px",
              width: "120px",
              cursor: guess ? "pointer" : "not-allowed",
            }}
            title={guess ? "Submit your guess" : "Drop a pin first"}
          >
            Submit Guess
          </button>
        </div>
      </div>
    </div>
  );
}
