import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Avatar, Divider, Tooltip } from '@heroui/react';
import { useAuth } from '../contexts/AuthContext';
import {
  LayoutDashboard,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
  Package,
  ShoppingCart,
  Archive,
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = React.memo(({ isCollapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const menuItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Inventory', path: '/inventory', icon: Archive },
    { name: 'Sales', path: '/sales', icon: ShoppingCart },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 h-screen
        ${isCollapsed ? 'w-16' : 'w-64'}
        bg-blue-700 text-white
        border-r border-blue-800
        transition-all duration-300
        flex flex-col
      `}
      aria-label="Main navigation"
    >
      {/* Header */}
      <div className="relative flex items-center h-14 px-4">
        {!isCollapsed && (
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-100">
            My App
          </span>
        )}
        <button
          onClick={onToggle}
          className="absolute right-2 rounded-md p-1 hover:bg-blue-600"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      <Divider className="bg-blue-800" />

      {/* User */}
      <div className="flex flex-col items-center gap-2 py-4">
        <Avatar
          name={user?.name}
          size="lg"
          className="bg-gradient-to-br from-blue-500 to-purple-600 text-black font-bold"
        />
        <span
          className={`
            text-sm font-medium transition-opacity
            ${isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}
          `}
        >
          {user?.name}
        </span>
      </div>

      <Divider className="bg-blue-800" />

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-1">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <Tooltip
            key={path}
            content={name}
            placement="right"
            isDisabled={!isCollapsed}
          >
            <NavLink
              to={path}
              className={({ isActive }) => `
                flex items-center gap-3 rounded-lg px-3 py-2
                transition-colors
                ${isCollapsed ? 'justify-center' : ''}
                ${
                  isActive
                    ? 'bg-blue-800 font-semibold'
                    : 'hover:bg-blue-600/50'
                }
              `}
            >
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`
                  transition-opacity duration-200
                  ${isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                `}
              >
                {name}
              </span>
            </NavLink>
          </Tooltip>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3">
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className={`
            w-full flex items-center gap-3 rounded-lg px-3 py-2
            text-red-200 hover:bg-red-500/20
            transition-colors
            ${isCollapsed ? 'justify-center' : ''}
          `}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span
            className={`
              transition-opacity
              ${isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
            `}
          >
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </span>
        </button>
      </div>
    </aside>
  );
});

Sidebar.displayName = 'Sidebar';
export default Sidebar;
