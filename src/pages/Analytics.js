import React, { useState } from 'react';
import { Calendar, Filter, Download, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import AreaChart from '../components/charts/AreaChart';

const Analytics = ({ data }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  const metrics = [
    { value: 'revenue', label: 'Revenue', icon: DollarSign },
    { value: 'users', label: 'Active Users', icon: Users },
    { value: 'engagement', label: 'Engagement', icon: Activity }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          <p className="text-gray-600 mt-1">Deep dive into your performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {timeRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Export Button */}
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Metrics Selector */}
      <div className="flex flex-wrap gap-2">
        {metrics.map(metric => {
          const Icon = metric.icon;
          return (
            <button
              key={metric.value}
              onClick={() => setSelectedMetric(metric.value)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                selectedMetric === metric.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{metric.label}</span>
            </button>
          );
        })}
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Trend</h3>
          <div className="chart-container">
            <LineChart data={data?.revenueData || []} />
          </div>
        </div>

        {/* User Growth */}
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth</h3>
          <div className="chart-container">
            <AreaChart data={data?.performanceData || []} />
          </div>
        </div>

        {/* Device Distribution */}
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Device Distribution</h3>
          <div className="chart-container">
            <BarChart data={data?.userActivity || []} />
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="stat-card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Avg Response Time</span>
              <span className="font-semibold text-gray-900">120ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Server Uptime</span>
              <span className="font-semibold text-green-600">99.9%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Error Rate</span>
              <span className="font-semibold text-yellow-600">0.12%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Cache Hit Rate</span>
              <span className="font-semibold text-blue-600">94.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analytics Table */}
      <div className="stat-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Detailed Metrics</h3>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-sm font-semibold text-gray-900">Metric</th>
                <th className="pb-3 text-sm font-semibold text-gray-900">Current</th>
                <th className="pb-3 text-sm font-semibold text-gray-900">Previous</th>
                <th className="pb-3 text-sm font-semibold text-gray-900">Change</th>
                <th className="pb-3 text-sm font-semibold text-gray-900">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="py-3 text-sm text-gray-900">Revenue</td>
                <td className="py-3 text-sm font-medium text-gray-900">$125,000</td>
                <td className="py-3 text-sm text-gray-600">$110,000</td>
                <td className="py-3 text-sm text-green-600">+13.6%</td>
                <td className="py-3">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </td>
              </tr>
              <tr>
                <td className="py-3 text-sm text-gray-900">Active Users</td>
                <td className="py-3 text-sm font-medium text-gray-900">8,432</td>
                <td className="py-3 text-sm text-gray-600">7,891</td>
                <td className="py-3 text-sm text-green-600">+6.9%</td>
                <td className="py-3">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </td>
              </tr>
              <tr>
                <td className="py-3 text-sm text-gray-900">Conversion Rate</td>
                <td className="py-3 text-sm font-medium text-gray-900">3.2%</td>
                <td className="py-3 text-sm text-gray-600">3.5%</td>
                <td className="py-3 text-sm text-red-600">-8.6%</td>
                <td className="py-3">
                  <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
