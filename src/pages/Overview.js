import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import StatsGrid from '../components/StatsGrid';
import ChartSection from '../components/ChartSection';

const Overview = ({ data }) => {
  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Real-Time Analytics Dashboard</h2>
        <div className="flex items-center space-x-2">
          <div className="pulse-dot"></div>
          <span className="text-sm text-green-600 font-medium">Connected</span>
          <Wifi className="w-4 h-4 text-green-600" />
        </div>
      </div>

      {/* Stats Grid */}
      <StatsGrid data={data} />

      {/* Charts Section */}
      <ChartSection data={data} />
    </div>
  );
};

export default Overview;
