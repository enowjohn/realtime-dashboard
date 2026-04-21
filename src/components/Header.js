import React from 'react';
import { BarChart3, Settings, Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-effect border-b border-gray-200/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-8 h-8 text-primary-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard Pro</h1>
              <p className="text-sm text-gray-600">Real-time analytics & insights</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              Overview
            </button>
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              Analytics
            </button>
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              Reports
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
