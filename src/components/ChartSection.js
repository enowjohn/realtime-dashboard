import React from 'react';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import PieChart from './charts/PieChart';
import AreaChart from './charts/AreaChart';

const ChartSection = ({ data }) => {
  return (
    <div className="space-y-8">
      {/* Top Row - Line Chart and Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Trend</h3>
          <div className="chart-container">
            <LineChart data={data?.revenueData || []} />
          </div>
        </div>
        
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">User Activity</h3>
          <div className="chart-container">
            <BarChart data={data?.userActivity || []} />
          </div>
        </div>
      </div>

      {/* Bottom Row - Pie Chart and Area Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Traffic Sources</h3>
          <div className="chart-container">
            <PieChart data={data?.trafficSources || []} />
          </div>
        </div>
        
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Metrics</h3>
          <div className="chart-container">
            <AreaChart data={data?.performanceData || []} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
