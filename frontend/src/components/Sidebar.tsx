import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, Avatar, Divider } from '@heroui/react';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, User, Settings, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      setIsLoggingOut(false);
    }
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } bg-gradient-to-b from-blue-600 to-blue-800 text-white h-screen fixed left-0 top-0 transition-all duration-300 ease-in-out shadow-xl z-50 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && (
          <h2 className="text-xl font-bold tracking-wide">My App</h2>
        )}
        <Button
          isIconOnly
          size="sm"
          variant="light"
          onPress={onToggle}
          className="text-white hover:bg-blue-700"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </Button>
      </div>

      <Divider className="bg-blue-500" />

      {/* User Info */}
      <div className="p-4 flex flex-col items-center gap-2">
        <Avatar
          name={user?.name}
          size={isCollapsed ? 'sm' : 'lg'}
          className="bg-blue-400 text-white"
        />
        {!isCollapsed && (
          <div className="text-center">
            <p className="font-semibold text-sm">{user?.name}</p>
            <p className="text-xs text-blue-200 truncate max-w-[200px]">
              {user?.email}
            </p>
          </div>
        )}
      </div>

      <Divider className="bg-blue-500" />

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const IconComponent = item.icon;
          return (
            <Button
              key={item.path}
              onPress={() => navigate(item.path)}
              className={`w-full justify-start ${
                isCollapsed ? 'px-2' : 'px-4'
              } ${
                isActive
                  ? 'bg-blue-700 text-white'
                  : 'bg-transparent text-white hover:bg-blue-700'
              }`}
              variant={isActive ? 'solid' : 'light'}
            >
              <IconComponent className="w-5 h-5" strokeWidth={2} />
              {!isCollapsed && <span className="ml-3">{item.name}</span>}
            </Button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4">
        <Button
          color="danger"
          variant="flat"
          onPress={handleLogout}
          isLoading={isLoggingOut}
          className={`w-full ${isCollapsed ? 'px-2' : 'px-4'}`}
        >
          {isCollapsed ? (
            <LogOut className="w-5 h-5" strokeWidth={2} />
          ) : isLoggingOut ? (
            'Logging out...'
          ) : (
            <>
              <LogOut className="w-5 h-5 mr-2" strokeWidth={2} />
              Logout
            </>
          )}
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;

