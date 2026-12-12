import { Routes, Route } from 'react-router-dom';
import ThreeLayerPage from './pages/ThreeLayerPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PublicTrackPage from './pages/PublicTrackPage'; 
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ThreeLayerPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<ThreeLayerPage />} />
      <Route path="/track/:lotId" element={<PublicTrackPage />} />

    </Routes>
  );
}