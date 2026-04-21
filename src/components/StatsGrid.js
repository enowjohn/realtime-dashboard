import React, { memo } from 'react';
import { TrendingUp, Users, DollarSign, Activity, ArrowUp, ArrowDown } from 'lucide-react';

const StatCard = ({ title, value, change, changeType, icon: Icon, color }) => {
  const isPositive = changeType === 'positive';
  
  return (
    <div className="stat-card group hover:scale-105 transition-transform duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className="text-sm text-gray-600">{title}</p>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200/50">
        <div className="text-xs text-gray-500">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

const StatsGrid = memo(({ data }) => {
  const stats = [
    {
      title: 'Total Revenue',
      value: `$${(data?.revenue || 0).toLocaleString()}`,
      change: data?.revenueChange || 0,
      changeType: data?.revenueChange >= 0 ? 'positive' : 'negative',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Active Users',
      value: (data?.activeUsers || 0).toLocaleString(),
      change: data?.usersChange || 0,
      changeType: data?.usersChange >= 0 ? 'positive' : 'negative',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Conversion Rate',
      value: `${data?.conversionRate || 0}%`,
      change: data?.conversionChange || 0,
      changeType: data?.conversionChange >= 0 ? 'positive' : 'negative',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      title: 'Server Load',
      value: `${data?.serverLoad || 0}%`,
      change: data?.loadChange || 0,
      changeType: data?.loadChange <= 0 ? 'positive' : 'negative',
      icon: Activity,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
});

StatsGrid.displayName = 'StatsGrid';

export default StatsGrid;
