import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import HackathonList from './pages/HackathonList';
import HackathonDetails from './pages/HackathonDetails';
import CreateHackathon from './pages/CreateHackathon';
import ManageHackathons from './pages/ManageHackathons';
import JoinTeam from './pages/JoinTeam';
import ManageTeam from './pages/ManageTeam';
import Landing from './pages/Landing';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing route */}
          <Route path="/" element={<Landing />} />

          {/* Public Authentication routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Public Hackathon catalog routes */}
          <Route path="/hackathons" element={<HackathonList />} />
          <Route path="/hackathons/:id" element={<HackathonDetails />} />

          {/* Protected Main routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teams/join"
            element={
              <ProtectedRoute>
                <JoinTeam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teams/my"
            element={
              <ProtectedRoute>
                <ManageTeam />
              </ProtectedRoute>
            }
          />

          {/* Organizer/Admin protected routes */}
          <Route
            path="/hackathons/new"
            element={
              <ProtectedRoute allowedRoles={['Organizer', 'Admin']}>
                <CreateHackathon />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hackathons/:id/edit"
            element={
              <ProtectedRoute allowedRoles={['Organizer', 'Admin']}>
                <CreateHackathon />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manage-hackathons"
            element={
              <ProtectedRoute allowedRoles={['Organizer', 'Admin']}>
                <ManageHackathons />
              </ProtectedRoute>
            }
          />

          {/* Catch-all redirection */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}


export default App;
