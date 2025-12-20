import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { FiLogOut, FiUser, FiBell, FiSettings, FiEdit2, FiCamera, FiX } from 'react-icons/fi';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  
  // Edit Profile State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    location: '',
    company: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    const init = async () => {
      // 1. Fetch user profile first to get location
      const profile = await fetchUserProfile();
      // 2. Then fetch ads with that location
      if (profile) {
        fetchAds(profile.profile?.location);
      } else {
        fetchAds();
      }
    };
    init();
  }, []);

  const fetchAds = async (location) => {
    try {
      let url = 'http://localhost:5000/api/ads';
      if (location) {
        url += `?location=${location}`;
      }
      const response = await axios.get(url);
      setAds(response.data);
      
      // Track impressions for all loaded ads
      const token = localStorage.getItem('token');
      const config = { headers: { 'Authorization': `Bearer ${token}` } };
      
      response.data.forEach(ad => {
        axios.post(`http://localhost:5000/api/ads/${ad._id}/impression`, {}, config)
          .catch(err => console.error(`Error tracking impression for ad ${ad._id}`, err));
      });
    } catch (error) {
      console.error('Error fetching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };
      const response = await axios.get('http://localhost:5000/api/users/profile', config);
      setUserProfile(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      return null;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditClick = () => {
    setEditForm({
      name: userProfile.name,
      location: userProfile.profile?.location || '',
      company: userProfile.profile?.company || ''
    });
    setPreviewUrl(userProfile.profile?.avatar || null);
    setIsEditing(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      let avatarUrl = userProfile.profile?.avatar;

      // Upload image if changed
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        const uploadRes = await axios.post('http://localhost:5000/api/uploads', formData, {
          headers: { 
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        avatarUrl = uploadRes.data.url;
      }

      // Update profile
      const updateData = {
        name: editForm.name,
        profile: {
          ...userProfile.profile,
          location: editForm.location,
          company: editForm.company,
          avatar: avatarUrl
        }
      };

      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };

      const response = await axios.put('http://localhost:5000/api/users/profile', updateData, config);
      setUserProfile(response.data);
      setIsEditing(false);
      
      // Refresh ads if location changed
      if (editForm.location !== userProfile.profile?.location) {
        setLoading(true);
        fetchAds(editForm.location);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  const handleAdClick = async (adId, targetUrl) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { 'Authorization': `Bearer ${token}` } };
      await axios.post(`http://localhost:5000/api/ads/${adId}/click`, {}, config);
      window.open(targetUrl, '_blank');
    } catch (error) {
      console.error('Error tracking click:', error);
      window.open(targetUrl, '_blank');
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
    <div className="user-dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>AdVantage</h2>
        </div>
        <div className="nav-user">
          <span>Welcome, {user?.name || 'User'}</span>
          <button onClick={handleLogout} className="btn-logout">
            <FiLogOut /> Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Your Personalized Dashboard</h1>
          <p>Discover the latest marketing campaigns and offers</p>
        </div>

        {userProfile ? (
          <div className="profile-card card">
            <div className="profile-header">
              <div className="profile-image-container">
                {userProfile.profile?.avatar ? (
                  <img 
                    src={userProfile.profile.avatar} 
                    alt="Profile" 
                    className="profile-avatar"
                  />
                ) : (
                  <FiUser className="profile-icon" />
                )}
              </div>
              <div className="profile-title">
                <h3>Your Profile</h3>
                <button onClick={handleEditClick} className="btn-icon" title="Edit Profile">
                  <FiEdit2 />
                </button>
              </div>
            </div>
            <div className="profile-info">
              <div className="info-item">
                <strong>Name:</strong> {userProfile.name}
              </div>
              <div className="info-item">
                <strong>Email:</strong> {userProfile.email}
              </div>
              {userProfile.profile?.company && (
                <div className="info-item">
                  <strong>Brand Name:</strong> {userProfile.profile.company}
                </div>
              )}
              {userProfile.profile?.location && (
                <div className="info-item">
                  <strong>Location:</strong> {userProfile.profile.location}
                </div>
              )}
            </div>
          </div>
        ) : (
           <div className="profile-card card error-card" style={{border: '1px solid #ff4444', padding: '20px', textAlign: 'center'}}>
             <div className="profile-header" style={{marginBottom: '10px'}}>
               <h3 style={{color: '#ff4444'}}>Device Error: Profile Failed to Load</h3>
             </div>
             <p style={{color: '#ccc', marginBottom: '15px'}}>Could not retrieve profile data. Please check if the server is running.</p>
             <button onClick={() => window.location.reload()} className="btn btn-secondary">Retry</button>
           </div>
        )}

        <div className="ads-section">
          <h2>Featured Marketing Campaigns</h2>
          {ads.length === 0 ? (
            <div className="no-ads">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
              <h3>No Campaigns Available</h3>
              <p>Check back later for new offers and opportunities!</p>
            </div>
          ) : (
            <div className="ads-grid">
              {ads.map((ad) => (
                <div key={ad._id} className="ad-card">
                  <div className="ad-image">
                    <img
                      src={ad.imageUrl || 'https://via.placeholder.com/400x250?text=Marketing+Ad'}
                      alt={ad.title}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x250?text=Marketing+Ad';
                      }}
                    />
                  </div>
                  <div className="ad-content">
                    <h3>{ad.title}</h3>
                    <p>{ad.description}</p>
                    <button
                      onClick={() => handleAdClick(ad._id, ad.targetUrl)}
                      className="btn btn-primary"
                    >
                      Learn More
                    </button>
                  </div>
                  <div className="ad-stats">
                    <span>{ad.clicks} clicks</span>
                    <span>{ad.impressions} views</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="modal-overlay" onClick={() => setIsEditing(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Profile</h3>
              <button className="btn-icon" onClick={() => setIsEditing(false)}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleUpdateProfile}>
              <div className="profile-upload-section">
                <div className="profile-preview">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" />
                  ) : (
                    <div className="profile-placeholder">
                      <FiUser />
                    </div>
                  )}
                  <label htmlFor="profile-upload" className="upload-btn">
                    <FiCamera />
                  </label>
                  <input 
                    id="profile-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={e => setEditForm({...editForm, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={e => setEditForm({...editForm, location: e.target.value})}
                  placeholder="Your city or campus"
                />
              </div>

              <div className="form-group">
                <label>Brand Name</label>
                <input
                  type="text"
                  value={editForm.company}
                  onChange={e => setEditForm({...editForm, company: e.target.value})}
                  placeholder="Your Brand or Business Name"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;

