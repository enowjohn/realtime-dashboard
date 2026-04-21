import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url) => {
  const [data, setData] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [error, setError] = useState(null);
  const ws = useRef(null);

  useEffect(() => {
    const connectWebSocket = () => {
      try {
        ws.current = new WebSocket(url);

        ws.current.onopen = () => {
          setConnectionStatus('connected');
          setError(null);
          console.log('WebSocket connected');
        };

        ws.current.onmessage = (event) => {
          try {
            const parsedData = JSON.parse(event.data);
            setData(parsedData);
          } catch (err) {
            console.error('Error parsing WebSocket message:', err);
          }
        };

        ws.current.onclose = () => {
          setConnectionStatus('disconnected');
          console.log('WebSocket disconnected');
          
          // Attempt to reconnect after 3 seconds
          setTimeout(() => {
            if (connectionStatus !== 'connected') {
              connectWebSocket();
            }
          }, 3000);
        };

        ws.current.onerror = (error) => {
          setConnectionStatus('error');
          setError('WebSocket connection error');
          console.error('WebSocket error:', error);
        };
      } catch (err) {
        setConnectionStatus('error');
        setError('Failed to create WebSocket connection');
        console.error('WebSocket creation error:', err);
      }
    };

    connectWebSocket();

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [url]);

  const sendMessage = (message) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
      return true;
    }
    return false;
  };

  return {
    data,
    connectionStatus,
    error,
    sendMessage
  };
};
