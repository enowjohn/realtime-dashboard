import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, Users, DollarSign, Wifi, WifiOff } from 'lucide-react';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import ChartSection from './components/ChartSection';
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Connection Status */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Real-Time Analytics Dashboard</h2>
          <div className="flex items-center space-x-2">
            {isConnected ? (
              <>
                <div className="pulse-dot"></div>
                <span className="text-sm text-green-600 font-medium">Connected</span>
                <Wifi className="w-4 h-4 text-green-600" />
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm text-red-600 font-medium">Disconnected</span>
                <WifiOff className="w-4 h-4 text-red-600" />
              </>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <StatsGrid data={processedData} />

        {/* Charts Section */}
        <ChartSection data={processedData} />
      </main>
    </div>
  );
}

export default App;
