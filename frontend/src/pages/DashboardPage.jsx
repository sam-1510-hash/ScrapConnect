import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/dashboard/Sidebar';
import UserDashboard from '../components/dashboard/user/UserDashboard';
import KabadiwalaDashboard from '../components/dashboard/kabadiwala/KabadiwalaDashboard';
import RecyclerDashboard from '../components/dashboard/recycler/RecyclerDashboard';

const roleNavItems = {
  user: [
    { id: 'overview', label: 'My Scrap', icon: 'fas fa-box' },
    { id: 'uploads', label: 'Uploads', icon: 'fas fa-cloud-upload-alt' },
     { id: 'nearby', label: 'Nearby Kabadiwalas', icon: 'fas fa-map-marker-alt' },
    { id: 'earnings', label: 'Earnings', icon: 'fas fa-wallet' },
  ],
  kabadiwala: [
    { id: 'overview', label: 'Overview', icon: 'fas fa-home' },
    { id: 'available', label: 'Available Pickups', icon: 'fas fa-inbox' },
    { id: 'collections', label: 'My Collections', icon: 'fas fa-truck-pickup' },
  ],
  recycler: [
    { id: 'overview', label: 'Overview', icon: 'fas fa-home' },
    { id: 'incoming', label: 'Incoming Lots', icon: 'fas fa-truck-loading' },
    { id: 'processed', label: 'Processed', icon: 'fas fa-recycle' },
  ],
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const navItems = roleNavItems[user.role] || roleNavItems.user;

  return (
    <div className="dashboard">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        navItems={navItems}
      />

            <main className="dashboard-main">
        {user.role === 'user' && (
          <UserDashboard activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
        {user.role === 'kabadiwala' && <KabadiwalaDashboard activeTab={activeTab} />}
        {user.role === 'recycler' && <RecyclerDashboard activeTab={activeTab} />}
      </main>
    </div>
  );
}