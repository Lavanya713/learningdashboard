import { NavLink } from "react-router-dom";

export default function SideBar() {
  return (
    <div className="sidebar">
      <h2>LMS</h2>

      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/activities">Activities</NavLink>
      <NavLink to="/calendar">Calendar</NavLink>
    </div>
  );
}