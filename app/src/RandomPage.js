import { useNavigate } from "react-router-dom";

export default function RandomPage() {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={() => navigate("/")}>Home</button>
      <h1>
        This is some page. There’s literally nothing in this RandomPage.js file
        if you want to use it for something else.
      </h1>
    </div>
  );
}