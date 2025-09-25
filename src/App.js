import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Panel from "./Panel";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/panel" 
          element={token ? <Panel /> : <Navigate to="/login" replace />} 
        />
        <Route path="*" element={<Navigate to={token ? "/panel" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
