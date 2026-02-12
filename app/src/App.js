// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


import StreetView from "./StreetView";
import Home from "./Home";
import Page from "./RandomPage";
import GameScene from "./GameScene";
import ScorePage from "./ScorePage"; // <-- match file name exactly

export default function App() {
  const navigate = useNavigate();
  
  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=`+process.env.REACT_APP_GOOGLE_MAPS_API_KEY+`&libraries=geometry`;
    script.async = true;
    document.body.appendChild(script);
  }, []); // empty dependency array ensures it runs only once

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/StreetView"
          element={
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
          <StreetView initialPosition={{ lat: 40.110343, lng: -88.227132 }} />
        </div>
        }
        />
        <Route path="/GameScene" element={<GameScene />} />
        <Route path="/Score" element={<ScorePage />} /> {/* <-- this one */}
      </Routes>
    </div>
  );
}

/*function MyButton() {
  return (
    <button>
      I'm a button
    </button>
  );
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
    </div>
  );
}

// changes*/