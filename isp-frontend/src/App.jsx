import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Customers from './pages/Customers';
import Plans from './pages/Plans';
import Bills from './pages/Bills';
import Complaints from './pages/Complaints';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // Temporary: Always true for dev without login flow
  const isAuthenticated = true; // token !== null
  return isAuthenticated ? (
    <div className="flex h-screen bg-neutral-900 text-white font-sans">
      <Sidebar />
      <div className="flex-1 overflow-auto p-8">
        {children}
      </div>
    </div>
  ) : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/customers" element={<PrivateRoute><Customers /></PrivateRoute>} />
        <Route path="/plans" element={<PrivateRoute><Plans /></PrivateRoute>} />
        <Route path="/bills" element={<PrivateRoute><Bills /></PrivateRoute>} />
        <Route path="/complaints" element={<PrivateRoute><Complaints /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
