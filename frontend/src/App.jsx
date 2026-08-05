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
import SubmissionPage from './pages/SubmissionPage';
import JudgeDashboard from './pages/JudgeDashboard';
import Leaderboard from './pages/Leaderboard';
import AdminDashboard from './pages/AdminDashboard';
import ParticipantProfile from './pages/ParticipantProfile';
import Winners from './pages/Winners';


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
          <Route path="/winners" element={<Winners />} />
          <Route path="/leaderboard/:hackathonId" element={<Leaderboard />} />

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
            path="/profile"
            element={
              <ProtectedRoute>
                <ParticipantProfile />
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
          <Route
            path="/submissions/:hackathonId"
            element={
              <ProtectedRoute allowedRoles={['Participant', 'Admin']}>
                <SubmissionPage />
              </ProtectedRoute>
            }
          />

          {/* Judge protected routes */}
          <Route
            path="/judge"
            element={
              <ProtectedRoute allowedRoles={['Judge', 'Admin']}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin protected routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminDashboard />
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
