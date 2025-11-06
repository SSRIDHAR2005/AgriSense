import React from 'react';
import { 
  Home, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  MapPin, 
  Settings,
  Package,
  MessageSquare,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const { user } = useAuth();

  const farmerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'crops', label: 'My Crops', icon: Package },
    { id: 'pools', label: 'Pool Management', icon: Users },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  const buyerNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'marketplace', label: 'Browse Crops', icon: ShoppingCart },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'suppliers', label: 'Suppliers', icon: Users },
    { id: 'analytics', label: 'Market Insights', icon: TrendingUp },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  const navItems = user?.type === 'farmer' ? farmerNavItems : buyerNavItems;

  return (
    <nav className="bg-white shadow-sm border-r border-gray-200 w-64 h-screen overflow-y-auto">
      <div className="p-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`
                  w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                  ${isActive 
                    ? 'bg-green-100 text-green-700 border-r-2 border-green-500' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-green-500' : 'text-gray-400'}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <button
            onClick={() => onViewChange('settings')}
            className={`
              w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
              ${currentView === 'settings'
                ? 'bg-green-100 text-green-700 border-r-2 border-green-500' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }
            `}
          >
            <Settings className={`mr-3 h-5 w-5 ${currentView === 'settings' ? 'text-green-500' : 'text-gray-400'}`} />
            Settings
          </button>
        </div>
      </div>
    </nav>
  );
}