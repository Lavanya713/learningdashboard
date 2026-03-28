import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="intro-container">
      <h1>Welcome to KLU Portal</h1>

      <p>
        A modern learning dashboard that helps students track courses and monitor their progress.
Engage with university activities and manage your learning journey in one place.
      </p>

      <button onClick={() => navigate("/login")}>
        Get Started
      </button>
    </div>
  );
}