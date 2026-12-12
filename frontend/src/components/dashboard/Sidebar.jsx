import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const roleIcons = {
  user: 'fas fa-house-user',
  kabadiwala: 'fas fa-people-carry-box',
  recycler: 'fas fa-industry',
};

export default function Sidebar({ activeTab, onTabChange, navItems }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'SC';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <a href="/" className="logo">
          <i className="fas fa-recycle"></i> ScrapConnect
        </a>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-avatar">{initials}</div>
        <div>
          <h4>{user?.fullName || 'User'}</h4>
          <span className="role-badge">
            <i className={roleIcons[user?.role] || 'fas fa-user'}></i>{' '}
            {user?.role || 'user'}
          </span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <i className={item.icon}></i> {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-link" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </aside>
  );
}