export default function RoundHUD({ target, guess }) {
    const fmt = (n) => (typeof n === "number" ? n.toFixed(6) : "—");
  
    return (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 2000,
          padding: "10px 14px",
          background: "rgba(0,0,0,0.65)",
          color: "white",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          fontSize: 14,
          display: "flex",
          gap: 24,
          alignItems: "center",
        }}
      >
        <div>
          <strong>Selected Location</strong>{" "}
          {target?.name ? `(${target.name})` : ""}
          :&nbsp;
          <span>lat {fmt(target?.lat)}, lng {fmt(target?.lng)}</span>
        </div>
        <div>
          <strong>Your Pin</strong>:&nbsp;
          <span>
            {guess
              ? `lat ${fmt(guess.lat)}, lng ${fmt(guess.lng)}`
              : "— drop a pin —"}
          </span>
        </div>
      </div>
    );
  }
  