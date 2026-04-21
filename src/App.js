import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Activity, TrendingUp, Users, DollarSign, Wifi, WifiOff } from 'lucide-react';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import ChartSection from './components/ChartSection';
import Overview from './pages/Overview';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import { useWebSocket } from './hooks/useWebSocket';
import { useDataProcessor } from './hooks/useDataProcessor';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:8080';
  const { data: realtimeData, connectionStatus } = useWebSocket(wsUrl);
  const { processedData, updateData } = useDataProcessor();

  useEffect(() => {
    setIsConnected(connectionStatus === 'connected');
  }, [connectionStatus]);

  useEffect(() => {
    if (realtimeData) {
      updateData(realtimeData);
    }
  }, [realtimeData, updateData]);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header isConnected={isConnected} />
        
        <main className="container mx-auto px-4 py-6 max-w-7xl">
          <Routes>
            <Route path="/" element={<Overview data={processedData} />} />
            <Route path="/analytics" element={<Analytics data={processedData} />} />
            <Route path="/reports" element={<Reports data={processedData} />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
