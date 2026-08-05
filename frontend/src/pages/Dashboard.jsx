import React from 'react';
import { useAuth } from '../context/AuthContext';
import ParticipantDashboard from './dashboards/ParticipantDashboard';
import JudgeDashboard       from './dashboards/JudgeDashboard';
import OrganizerDashboard   from './dashboards/OrganizerDashboard';
import AdminDashboard       from './AdminDashboard';

/**
 * Smart Dashboard Router
 * Detects the logged-in user's role and renders the matching
 * role-specific dashboard UI.
 *
 *  Participant → ParticipantDashboard  (Space Grotesk · Indigo/Amber)
 *  Judge       → JudgeDashboard       (DM Mono · Teal/Rose)
 *  Organizer   → OrganizerDashboard   (Syne · Violet/Emerald)
 *  Admin       → AdminDashboard
 */
const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case 'Judge':
      return <JudgeDashboard />;
    case 'Organizer':
      return <OrganizerDashboard />;
    case 'Admin':
      return <AdminDashboard />;
    case 'Participant':
    default:
      return <ParticipantDashboard />;
  }
};

export default Dashboard;
