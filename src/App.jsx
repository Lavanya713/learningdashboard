import { Routes, Route } from "react-router-dom";

import Intro from "./pages/Intro";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Activities from "./pages/Activities";
import CalendarPage from "./pages/CalendarPage";
import Layout from "./layout/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/calendar" element={<CalendarPage />} />
          </Route>
        </Route>

      </Routes>
    </AuthProvider>
  );
}