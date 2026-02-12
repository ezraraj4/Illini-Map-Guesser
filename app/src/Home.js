import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const images = [
    "/homepage/Babcock_Hall.JPG",
    "/homepage/Basketball_Facility.JPG",
    "/homepage/Bevier_Hall.JPG",
    "/homepage/Bromley_Hall.JPG",
    "/homepage/Computing_Applications_Building.JPG",
    "/homepage/Evans_Scholars_Scholarship_House.JPG",
    "/homepage/Hendrick_House.JPG",
    "/homepage/Huff_Hall.JPG",
    "/homepage/Law_Building.JPG",
    "/homepage/Main_Quad_NE_Corner.JPG",
    "/homepage/Nick_Halonyak_Micro_Nanotechnology_Laboratory.JPG",
    "/homepage/Red_Herring_Restaurant.JPG",
    "/homepage/Springfield_Ave_and_First_St.JPG",
    "/homepage/Taft_Van_Doren.JPG",
    "/homepage/TCBC.jpg",
    "/homepage/Wright_and_University.JPG",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); // each image shows for 5 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="home-container">
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`background-layer ${idx === current ? "visible" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className="overlay">
        <h1 className="title">How well do you know the UIUC campus?</h1>
        <nav className="button-group">
          <button onClick={() => navigate("/GameScene")}>Play Game</button>
          <button onClick={() => navigate("/StreetView")}>Explore Campus</button>
        </nav>
      </div>
    </div>
  );
}