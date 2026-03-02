import { Routes, Route, Link, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import EventSimulator from "./pages/EventSimulator";
import Dashboard from "./pages/Dashboard";
import AuditLog from "./pages/AuditLog";
import LaterQueue from "./pages/LaterQueue";
import RulesManager from "./pages/RulesManager";
import Metrics from "./pages/Metrics";

function App() {
  const isAuthenticated = localStorage.getItem("isAuthenticated");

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
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
          }
        />

        <Route
          path="/dashboard"
          element={
            isAuthenticated ? <Dashboard /> : <Navigate to="/" />
          }
        />

        <Route
          path="/simulate"
          element={
            isAuthenticated ? <EventSimulator /> : <Navigate to="/" />
          }
        />

        <Route
          path="/audit"
          element={
            isAuthenticated ? <AuditLog /> : <Navigate to="/" />
          }
        />

        <Route
          path="/later"
          element={
            isAuthenticated ? <LaterQueue /> : <Navigate to="/" />
          }
        />

        <Route
          path="/rules"
          element={
            isAuthenticated ? <RulesManager /> : <Navigate to="/" />
          }
        />

        <Route
          path="/metrics"
          element={
            isAuthenticated ? <Metrics /> : <Navigate to="/" />
          }
        />
      </Routes>
    </div>
  );
}

export default App;