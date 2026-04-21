import React, { useState } from 'react';
import { Calendar, Download, FileText, Filter, Search, Eye, Edit, Trash2, Plus } from 'lucide-react';
import PieChart from '../components/charts/PieChart';

const Reports = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [reports, setReports] = useState([
    {
      id: 1,
      title: 'Monthly Performance Report',
      description: 'Comprehensive analysis of monthly metrics and KPIs',
      date: '2024-01-15',
      type: 'Performance',
      status: 'Completed',
      size: '2.4 MB'
    },
    {
      id: 2,
      title: 'User Engagement Analysis',
      description: 'Deep dive into user behavior and engagement patterns',
      date: '2024-01-10',
      type: 'Analytics',
      status: 'Completed',
      size: '1.8 MB'
    },
    {
      id: 3,
      title: 'Revenue Breakdown Q4 2023',
      description: 'Quarterly revenue analysis with projections',
      date: '2024-01-05',
      type: 'Financial',
      status: 'Completed',
      size: '3.1 MB'
    },
    {
      id: 4,
      title: 'Weekly Traffic Summary',
      description: 'Weekly overview of website traffic and sources',
      date: '2024-01-20',
      type: 'Traffic',
      status: 'In Progress',
      size: '0.9 MB'
    },
    {
      id: 5,
      title: 'Server Performance Report',
      description: 'Technical performance metrics and optimization recommendations',
      date: '2024-01-18',
      type: 'Technical',
      status: 'Completed',
      size: '1.2 MB'
    }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      const newReport = {
        id: reports.length + 1,
        title: `Generated Report ${reports.length + 1}`,
        description: 'Automatically generated report with current dashboard data',
        date: new Date().toISOString().split('T')[0],
        type: 'Analytics',
        status: 'Completed',
        size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`
      };
      
      setReports(prev => [newReport, ...prev]);
      setIsGenerating(false);
    }, 2000);
  };

  const resetRecords = () => {
    setReports([]);
  };

  const reportTypes = [
    'All Types',
    'Performance',
    'Analytics',
    'Financial',
    'Traffic',
    'Technical'
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports</h2>
          <p className="text-gray-600 mt-1">Generate and manage your analytical reports</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button
            onClick={generateReport}
            disabled={isGenerating}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            <span>{isGenerating ? 'Generating...' : 'Generate Report'}</span>
          </button>
          
          <button
            onClick={resetRecords}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset All Records</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Reports</p>
              <p className="text-2xl font-bold text-gray-900">{reports.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">
                {reports.filter(r => {
                  const reportDate = new Date(r.date);
                  const now = new Date();
                  return reportDate.getMonth() === now.getMonth() && 
                         reportDate.getFullYear() === now.getFullYear();
                }).length}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {reports.filter(r => r.status === 'In Progress').length}
              </p>
            </div>
            <Eye className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Size</p>
              <p className="text-2xl font-bold text-gray-900">
                {reports.reduce((total, report) => {
                  const size = parseFloat(report.size);
                  return total + size;
                }, 0).toFixed(1)}MB
              </p>
            </div>
            <Download className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
            {reportTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <div key={report.id} className="stat-card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">{report.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-xs text-gray-500">{report.date}</span>
                  <span className="text-xs text-gray-500">({report.size})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(report.status)}`}>
                    {report.status}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                    {report.type}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-600 hover:text-blue-600 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-600 hover:text-green-600 transition-colors">
                  <Download className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-600 hover:text-gray-900 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-600 hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Distribution Chart */}
      <div className="stat-card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Distribution by Type</h3>
        <div className="chart-container">
          <PieChart data={data?.trafficSources || []} />
        </div>
      </div>
    </div>
  );
};

export default Reports;
