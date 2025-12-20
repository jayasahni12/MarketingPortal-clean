import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { 
  FiLogOut, 
  FiUsers, 
  FiTrendingUp, 
  FiPlus, 
  FiEdit2, 
  FiTrash2, 
  FiEye,
  FiEyeOff,
  FiBarChart2,
  FiSettings,
  FiCamera,
  FiX,
  FiUser
} from 'react-icons/fi';
import './AdminDashboard.css';
import AnalyticsChart from '../components/AnalyticsChart';

const AdminDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalAdmins: 0, totalAccounts: 0 });
  const [loading, setLoading] = useState(true);
  const [showAdForm, setShowAdForm] = useState(false);
  const [editingAd, setEditingAd] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    targetUrl: '',
    status: 'active',
    startDate: '',
    endDate: '',
    category: 'general',
    priority: 0,
    targetLocation: 'All'
  });

  const [userProfile, setUserProfile] = useState(null);
  
  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    location: '',
    company: ''
  });
  const [profileImage, setProfileImage] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);

  useEffect(() => {
    fetchAds();
    fetchStats();
    fetchUserProfile();
  }, []);

  const fetchAds = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/ads/admin/all');
      setAds(response.data);
    } catch (error) {
      console.error('Error fetching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/profile');
      setUserProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleEditProfileClick = () => {
    setProfileForm({
      name: userProfile?.name || '',
      location: userProfile?.profile?.location || '',
      company: userProfile?.profile?.company || ''
    });
    setProfilePreview(userProfile?.profile?.avatar || null);
    setIsEditingProfile(true);
  };

  const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      let avatarUrl = userProfile?.profile?.avatar;

      if (profileImage) {
        const formData = new FormData();
        formData.append('image', profileImage);
        const uploadRes = await axios.post('http://localhost:5000/api/uploads', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        avatarUrl = uploadRes.data.url;
      }

      const updateData = {
        name: profileForm.name,
        profile: {
          ...userProfile?.profile,
          location: profileForm.location,
          company: profileForm.company,
          avatar: avatarUrl
        }
      };

      const response = await axios.put('http://localhost:5000/api/users/profile', updateData);
      setUserProfile(response.data);
      setIsEditingProfile(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const uploadImage = async (file) => {
    const data = new FormData();
    data.append('image', file);
    const response = await axios.post('http://localhost:5000/api/uploads', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let finalImageUrl = formData.imageUrl;
      if (imageFile) {
        finalImageUrl = await uploadImage(imageFile);
      }

      if (editingAd) {
        await axios.put(`http://localhost:5000/api/ads/${editingAd._id}`, {
          ...formData,
          imageUrl: finalImageUrl
        });
      } else {
        await axios.post('http://localhost:5000/api/ads', {
          ...formData,
          imageUrl: finalImageUrl
        });
      }
      setShowAdForm(false);
      setEditingAd(null);
      setImageFile(null);
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        targetUrl: '',
        status: 'active',
        startDate: '',
        endDate: '',
        category: 'general',
        priority: 0
      });
      fetchAds();
    } catch (error) {
      console.error('Error saving ad:', error);
      alert('Error saving ad. Please try again.');
    }
  };

  const handleEdit = (ad) => {
    setEditingAd(ad);
    setFormData({
      title: ad.title,
      description: ad.description,
      imageUrl: ad.imageUrl,
      targetUrl: ad.targetUrl,
      status: ad.status,
      startDate: ad.startDate ? new Date(ad.startDate).toISOString().split('T')[0] : '',
      endDate: ad.endDate ? new Date(ad.endDate).toISOString().split('T')[0] : '',
      category: ad.category || 'general',
      priority: ad.priority || 0,
      targetLocation: ad.targetLocation || 'All'
    });
    setShowAdForm(true);
  };

  const handleDelete = async (adId) => {
    if (window.confirm('Are you sure you want to delete this ad?')) {
      try {
        await axios.delete(`http://localhost:5000/api/ads/${adId}`);
        fetchAds();
      } catch (error) {
        console.error('Error deleting ad:', error);
        alert('Error deleting ad. Please try again.');
      }
    }
  };

  const toggleAdStatus = async (ad) => {
    try {
      const newStatus = ad.status === 'active' ? 'paused' : 'active';
      await axios.put(`http://localhost:5000/api/ads/${ad._id}`, { ...ad, status: newStatus });
      fetchAds();
    } catch (error) {
      console.error('Error updating ad status:', error);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <div className="nav-brand">
          <h2>AdVantage Admin</h2>
        </div>
        <div className="nav-user">
          <div className="profile-image-container" style={{ width: '40px', height: '40px' }}>
            {userProfile?.profile?.avatar ? (
              <img 
                src={userProfile.profile.avatar} 
                alt="Profile" 
                className="profile-avatar"
              />
            ) : (
              <FiUser />
            )}
          </div>
          <span>Welcome, {user?.name || 'Admin'}</span>
          <button onClick={handleEditProfileClick} className="btn-icon" title="Edit Profile" style={{ width: '32px', height: '32px' }}>
            <FiEdit2 />
          </button>
          <button onClick={handleLogout} className="btn-logout">
            <FiLogOut /> Logout
          </button>
        </div>
      </nav>

      <div className="admin-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage marketing campaigns and users</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FiUsers />
            </div>
            <div className="stat-info">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FiSettings />
            </div>
            <div className="stat-info">
              <h3>{stats.totalAdmins}</h3>
              <p>Total Admins</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FiBarChart2 />
            </div>
            <div className="stat-info">
              <h3>{stats.totalAccounts}</h3>
              <p>Total Accounts</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FiTrendingUp />
            </div>
            <div className="stat-info">
              <h3>{ads.filter(ad => ad.status === 'active').length}</h3>
              <p>Active Campaigns</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FiEye />
            </div>
            <div className="stat-info">
              <h3>{ads.reduce((acc, curr) => acc + (curr.impressions || 0), 0)}</h3>
              <p>Total Views</p>
            </div>
          </div>
          <div className="stat-card">
             <div className="stat-icon">
               <FiBarChart2 />
             </div>
             <div className="stat-info">
               <h3>{ads.length}</h3>
               <p>Total Campaigns</p>
             </div>
          </div>
        </div>
        
        {/* Analytics Chart */}
        <AnalyticsChart ads={ads} />

        {/* Ad Management Section */}
        <div className="ads-management">
          <div className="section-header">
            <h2>Marketing Campaigns</h2>
            <button 
              onClick={() => {
                setShowAdForm(true);
                setEditingAd(null);
                setFormData({
                  title: '',
                  description: '',
                  imageUrl: '',
                  targetUrl: '',
                  status: 'active',
                  startDate: '',
                  endDate: '',
                  category: 'general',
                  priority: 0,
                  targetLocation: 'All'
                });
              }}
              className="btn btn-primary"
            >
              <FiPlus /> Create New Campaign
            </button>
          </div>

          {/* Ad Form Modal */}
          {showAdForm && (
            <div className="modal-overlay" onClick={() => setShowAdForm(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h3>{editingAd ? 'Edit Campaign' : 'Create New Campaign'}</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      placeholder="Campaign Title"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      placeholder="Campaign Description"
                    />
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleInputChange}
                      required
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                <div className="form-group">
                  <label>Or upload image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  />
                  <small style={{ color: '#666' }}>
                    Supported: jpg, png, webp, gif. Max 5MB.
                  </small>
                </div>
                  <div className="form-group">
                    <label>Target URL</label>
                    <input
                      type="url"
                      name="targetUrl"
                      value={formData.targetUrl}
                      onChange={handleInputChange}
                      required
                      placeholder="https://example.com"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Date</label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                      >
                        <option value="active">Active</option>
                        <option value="paused">Paused</option>
                        <option value="inactive">Inactive</option>
                        <option value="pending">Pending</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Target Location</label>
                      <input
                        type="text"
                        name="targetLocation"
                        value={formData.targetLocation}
                        onChange={handleInputChange}
                        placeholder="e.g. Delhi, Campus A, or 'All'"
                        required
                      />
                      <small style={{ color: '#666', fontSize: '0.8em', marginTop: '5px', display: 'block' }}>
                        Type "All" to show to everyone, or a specific location.
                      </small>
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        placeholder="general"
                      />
                    </div>
                    <div className="form-group">
                      <label>Priority</label>
                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleInputChange}
                      >
                        <option value="3">High</option>
                        <option value="2">Medium</option>
                        <option value="1">Low</option>
                        <option value="0">Default</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      {editingAd ? 'Update Campaign' : 'Create Campaign'}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowAdForm(false);
                        setEditingAd(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Ads List */}
          {ads.length === 0 ? (
            <div className="no-ads">
              <p>No campaigns yet. Create your first campaign!</p>
            </div>
          ) : (
            <div className="ads-table-container">
              <table className="ads-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Views</th>
                    <th>Clicks</th>
                    <th>CTR</th>
                    <th>Date Range</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ads.map((ad) => (
                    <tr key={ad._id}>
                      <td>
                        <img 
                          src={ad.imageUrl || 'https://via.placeholder.com/100x60?text=Ad'} 
                          alt={ad.title}
                          className="ad-thumbnail"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100x60?text=Ad';
                          }}
                        />
                      </td>
                      <td>
                        <div className="ad-title-cell">
                          <strong>{ad.title}</strong>
                          <span className="ad-category">{ad.category}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge status-${ad.status}`}>
                          {ad.status}
                        </span>
                      </td>
                      <td>
                        {ad.priority === 3 ? 'High' : ad.priority === 2 ? 'Medium' : ad.priority === 1 ? 'Low' : 'Default'}
                      </td>
                      <td>{ad.impressions || 0}</td>
                      <td>{ad.clicks || 0}</td>
                      <td>
                        {ad.impressions > 0 
                          ? `${((ad.clicks / ad.impressions) * 100).toFixed(1)}%` 
                          : '0.0%'}
                      </td>
                      <td>
                        <div className="date-range">
                          {new Date(ad.startDate).toLocaleDateString()} - {new Date(ad.endDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => navigate(`/admin/analytics/${ad._id}`)}
                            className="btn-icon"
                            title="View Analytics"
                          >
                            <FiBarChart2 />
                          </button>
                          <button
                            onClick={() => toggleAdStatus(ad)}
                            className="btn-icon"
                            title={ad.status === 'active' ? 'Deactivate' : 'Activate'}
                          >
                            {ad.status === 'active' ? <FiEyeOff /> : <FiEye />}
                          </button>
                          <button
                            onClick={() => handleEdit(ad)}
                            className="btn-icon"
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDelete(ad._id)}
                            className="btn-icon btn-icon-danger"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="modal-overlay" onClick={() => setIsEditingProfile(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Admin Profile</h3>
              <button className="btn-icon" onClick={() => setIsEditingProfile(false)}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleUpdateProfile}>
              <div className="profile-upload-section">
                <div className="profile-preview">
                  {profilePreview ? (
                    <img src={profilePreview} alt="Preview" />
                  ) : (
                    <div className="profile-placeholder">
                      <FiUser />
                    </div>
                  )}
                  <label htmlFor="admin-profile-upload" className="upload-btn">
                    <FiCamera />
                  </label>
                  <input 
                    id="admin-profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={e => setProfileForm({...profileForm, location: e.target.value})}
                  placeholder="Your city"
                />
              </div>

              <div className="form-group">
                <label>Brand Name</label>
                <input
                  type="text"
                  value={profileForm.company}
                  onChange={e => setProfileForm({...profileForm, company: e.target.value})}
                  placeholder="Brand or Business Name"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={() => setIsEditingProfile(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;



