import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import EventSimulator from "./pages/EventSimulator";
import Dashboard from "./pages/Dashboard";
import AuditLog from "./pages/AuditLog";
import LaterQueue from "./pages/LaterQueue";
import RulesManager from "./pages/RulesManager";
import Metrics from "./pages/Metrics";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    setIsAuthenticated(auth === "true");
  }, []);

  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/" />;
  };

  return (
    <div>
      {isAuthenticated && (
        <nav className="bg-gray-900 text-white p-4 flex flex-wrap gap-4">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/simulate">Event Simulator</Link>
          <Link to="/audit">Audit Log</Link>
          <Link to="/later">LATER Queue</Link>
          <Link to="/rules">Rules Manager</Link>
          <Link to="/metrics">Metrics</Link>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/simulate"
          element={
            <ProtectedRoute>
              <EventSimulator />
            </ProtectedRoute>
          }
        />

        <Route
          path="/audit"
          element={
            <ProtectedRoute>
              <AuditLog />
            </ProtectedRoute>
          }
        />

        <Route
          path="/later"
          element={
            <ProtectedRoute>
              <LaterQueue />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rules"
          element={
            <ProtectedRoute>
              <RulesManager />
            </ProtectedRoute>
          }
        />

        <Route
          path="/metrics"
          element={
            <ProtectedRoute>
              <Metrics />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;