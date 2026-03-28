import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <h2>Learning Dashboard</h2>

      <nav className="nav-buttons">
        <button onClick={() => navigate("/dashboard")} className="nav-btn">
          Dashboard
        </button>
        <button onClick={() => navigate("/courses")} className="nav-btn">
          Courses
        </button>
        <button onClick={() => navigate("/activities")} className="nav-btn">
          Activities
        </button>
        <button onClick={() => navigate("/calendar")} className="nav-btn">
          Calendar
        </button>
        <button onClick={handleLogout} className="nav-btn logout-btn">
          Logout
        </button>
      </nav>
    </header>
  );
}