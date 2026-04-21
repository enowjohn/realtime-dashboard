# Real-Time Dashboard with Charts

A modern, responsive real-time dashboard showcasing data visualization, WebSocket integration, and mobile-first design. This project demonstrates the key skills that companies are looking for in modern web development.

## 🚀 Features

### Core Skills Demonstrated
- **Data Visualization**: Interactive charts using Chart.js with multiple chart types
- **Real-Time Updates**: WebSocket integration for live data streaming
- **API Integration**: Mock WebSocket server simulating real-time data
- **Performance**: Optimized rendering with React hooks and efficient data processing
- **Responsive Design**: Mobile-first approach with TailwindCSS (60%+ traffic focus)

### Dashboard Components
- **Live Statistics Cards**: Real-time KPIs with trend indicators
- **Line Charts**: Revenue trends over time
- **Bar Charts**: User activity by device type
- **Pie Charts**: Traffic source distribution
- **Area Charts**: Performance metrics (Response time & CPU usage)
- **Connection Status**: Real-time WebSocket connection indicator

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: TailwindCSS 3.3.0
- **Charts**: Chart.js 4.4.0 with react-chartjs-2
- **WebSocket**: Native WebSocket API
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📱 Responsive Design

The dashboard is built with a mobile-first approach:
- **Mobile**: Single column layout with stacked cards
- **Tablet**: Two-column grid for charts
- **Desktop**: Four-column stats grid with two-by-two chart layout
- **Touch-friendly**: Optimized interactions for mobile devices

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd realtime-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the WebSocket server:
```bash
npm run server
```

4. In a new terminal, start the React app:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📊 Data Flow

```
WebSocket Server (port 8080)
    ↓ (real-time data every 2 seconds)
React Dashboard (port 3000)
    ↓ (processed data)
Chart Components
    ↓ (visualized metrics)
User Interface
```

## 🏗️ Project Structure

```
realtime-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── StatsGrid.js
│   │   ├── ChartSection.js
│   │   └── charts/
│   │       ├── LineChart.js
│   │       ├── BarChart.js
│   │       ├── PieChart.js
│   │       └── AreaChart.js
│   ├── hooks/
│   │   ├── useWebSocket.js
│   │   └── useDataProcessor.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── server/
│   └── index.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔧 Configuration

### WebSocket Connection
- Default URL: `ws://localhost:8080`
- Auto-reconnect: Enabled (3-second interval)
- Update frequency: Every 2 seconds

### Chart Configuration
- Animation duration: 750ms
- Responsive: Yes
- Interactive tooltips: Enabled
- Custom styling: TailwindCSS integration

## 📈 Performance Features

- **React.memo**: Prevents unnecessary re-renders
- **useCallback**: Optimizes function references
- **WebSocket reconnection**: Automatic recovery
- **Data caching**: Efficient state management
- **Lazy loading**: Chart components render on demand

## 🎨 Customization

### Colors
Primary colors are defined in `tailwind.config.js`:
- Primary: Blue palette
- Secondary: Gray palette
- Custom colors for charts

### Data Updates
Modify the `generateRealtimeData()` function in `server/index.js` to customize:
- Data ranges
- Update frequency
- Chart types
- Metrics displayed

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
- `PORT`: WebSocket server port (default: 8080)
- `REACT_APP_WS_URL`: WebSocket URL (optional)

## 📱 Mobile Features

- **Touch gestures**: Swipe-friendly navigation
- **Responsive charts**: Auto-scaling for small screens
- **Optimized layout**: Stackable components
- **Fast loading**: Optimized bundle size

## 🔍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📞 Support

For questions or support, please open an issue in the repository.
