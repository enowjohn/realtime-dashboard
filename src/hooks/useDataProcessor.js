import { useState, useCallback } from 'react';

export const useDataProcessor = () => {
  const [processedData, setProcessedData] = useState({
    revenue: 125000,
    revenueChange: 12.5,
    activeUsers: 8432,
    usersChange: 8.2,
    conversionRate: 3.2,
    conversionChange: -2.1,
    serverLoad: 45,
    loadChange: -5.3,
    revenueData: [],
    userActivity: [],
    trafficSources: [],
    performanceData: []
  });

  const generateMockData = useCallback(() => {
    const now = new Date();
    const timeLabels = [];
    
    for (let i = 5; i >= 0; i--) {
      const time = new Date(now - i * 4 * 60 * 60 * 1000);
      timeLabels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }

    return {
      revenue: Math.floor(Math.random() * 50000) + 100000,
      revenueChange: (Math.random() * 20) - 10,
      activeUsers: Math.floor(Math.random() * 5000) + 5000,
      usersChange: (Math.random() * 15) - 5,
      conversionRate: parseFloat((Math.random() * 2 + 2).toFixed(1)),
      conversionChange: (Math.random() * 4) - 2,
      serverLoad: Math.floor(Math.random() * 30) + 30,
      loadChange: (Math.random() * 10) - 5,
      revenueData: timeLabels.map(time => ({
        time,
        value: Math.floor(Math.random() * 20000) + 10000
      })),
      userActivity: [
        { category: 'Desktop', value: Math.floor(Math.random() * 1000) + 1000 },
        { category: 'Mobile', value: Math.floor(Math.random() * 1500) + 1500 },
        { category: 'Tablet', value: Math.floor(Math.random() * 500) + 500 },
        { category: 'Smart TV', value: Math.floor(Math.random() * 300) + 200 },
        { category: 'Other', value: Math.floor(Math.random() * 200) + 100 }
      ],
      trafficSources: [
        { source: 'Direct', value: Math.floor(Math.random() * 20) + 25 },
        { source: 'Social', value: Math.floor(Math.random() * 15) + 20 },
        { source: 'Referral', value: Math.floor(Math.random() * 10) + 15 },
        { source: 'Organic', value: Math.floor(Math.random() * 10) + 10 },
        { source: 'Email', value: Math.floor(Math.random() * 5) + 5 }
      ],
      performanceData: timeLabels.map(time => ({
        time,
        responseTime: Math.floor(Math.random() * 50) + 80,
        cpuUsage: Math.floor(Math.random() * 30) + 40
      }))
    };
  }, []);

  const updateData = useCallback((newData) => {
    if (newData) {
      setProcessedData(prevData => ({
        ...prevData,
        ...newData
      }));
    } else {
      // Generate mock data if no real data is available
      const mockData = generateMockData();
      setProcessedData(prevData => ({
        ...prevData,
        ...mockData
      }));
    }
  }, [generateMockData]);

  // Initialize with mock data
  useState(() => {
    const mockData = generateMockData();
    setProcessedData(mockData);
  });

  return {
    processedData,
    updateData
  };
};
