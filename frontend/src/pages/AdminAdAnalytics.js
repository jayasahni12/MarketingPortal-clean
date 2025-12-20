import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FiArrowLeft, FiBarChart2 } from 'react-icons/fi';
import './AdminDashboard.css'; // Re-use admin styles

const AdminAdAnalytics = () => {
  const { adId } = useParams();
  const [analytics, setAnalytics] = useState([]);
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: { Authorization: `Bearer ${token}` }
        };

        // Fetch Ad Details
        const adResponse = await axios.get(`http://localhost:5000/api/ads/${adId}`, config);
        setAd(adResponse.data);

        // Fetch Analytics
        const analyticsResponse = await axios.get(`http://localhost:5000/api/ads/admin/analytics/${adId}`, config);
        setAnalytics(analyticsResponse.data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [adId]);

  if (loading) return <div className="dashboard-loading"><div className="spinner"></div></div>;

  return (
    <div className="admin-dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>AdVantage Analytics</h2>
        </div>
        <div className="nav-user">
          <Link to="/admin" className="btn btn-secondary">
            <FiArrowLeft /> Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Location Analytics</h1>
          {ad && <p>Campaign: <strong>{ad.title}</strong></p>}
        </div>

        <div className="card">
          {analytics.length === 0 ? (
            <div className="no-data">
              <h3>No analytics data yet</h3>
              <p>Wait for users to view or click this ad.</p>
            </div>
          ) : (
            <div className="table-container ads-table-container">
              <table className="ads-table">
                <thead>
                  <tr>
                    <th>Location</th>
                    <th>Impressions</th>
                    <th>Clicks</th>
                    <th>CTR (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.map((item) => {
                    const ctr = item.impressions > 0 
                      ? ((item.clicks / item.impressions) * 100).toFixed(1) 
                      : '0.0';
                    return (
                      <tr key={item._id}>
                        <td><strong>{item.location}</strong></td>
                        <td>{item.impressions}</td>
                        <td>{item.clicks}</td>
                        <td>
                          <span className={`status-badge ${parseFloat(ctr) > 2 ? 'active' : 'inactive'}`}>
                            {ctr}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAdAnalytics;
