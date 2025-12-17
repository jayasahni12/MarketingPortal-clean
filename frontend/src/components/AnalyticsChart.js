import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const AnalyticsChart = ({ ads }) => {
  // Transform data for the chart
  const data = ads.map(ad => ({
    name: ad.title.length > 15 ? ad.title.substring(0, 15) + '...' : ad.title,
    clicks: ad.clicks || 0,
    impressions: ad.impressions || 0
  }));

  if (ads.length === 0) {
    return (
      <div className="chart-placeholder">
        <p>No data available for analytics</p>
      </div>
    );
  }

  return (
    <div className="analytics-chart-container" style={{ 
      background: '#1C2541', 
      padding: '20px', 
      borderRadius: '10px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
      marginBottom: '30px',
      border: '1px solid #2E3A59'
    }}>
      <h3 style={{ marginBottom: '20px', color: '#EAEAEA' }}>Campaign Performance</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} stroke="#2E3A59" />
            <XAxis dataKey="name" stroke="#B0B7C3" />
            <YAxis stroke="#B0B7C3" />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '10px', 
                border: 'none', 
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                background: '#1C2541',
                color: '#EAEAEA'
              }}
            />
            <Legend wrapperStyle={{ color: '#EAEAEA' }} />
            <Bar dataKey="impressions" name="Impressions" fill="#3A6F5B" radius={[10, 10, 0, 0]} />
            <Bar dataKey="clicks" name="Clicks" fill="#4F8A74" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;
