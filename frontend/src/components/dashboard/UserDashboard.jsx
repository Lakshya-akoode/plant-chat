'use client';

import { useState, useEffect } from 'react';
import Header from '../common/formheader/Header';
import AboutMeTab from './tabs/AboutMeTab';
import LogsTab from './tabs/LogsTab';
import SearchHistoryTab from './tabs/SearchHistoryTab';
import SurveyHistoryTab from './tabs/SurveyHistoryTab';
import CommunityTab from './tabs/CommunityTab';
import Footer from '../common/footer/Footer';

const UserDashboard = ({ user,basicIdentityData,locationHousingData,educationOccupationData,lifestyleHabitsData,dietNutritionData,plantInteractionData,socialSubstanceData,technologyAccessData }) => {
  const [activeTab, setActiveTab] = useState('about');
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user profile data from questionnaire responses
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      // This would typically fetch from API endpoints
      // For now, we'll use localStorage data
      const basicIdentity = JSON.parse(localStorage.getItem('basicIdentity') || '{}');
      const locationHousing = JSON.parse(localStorage.getItem('locationHousing') || '{}');
      const lifestyleHabits = JSON.parse(localStorage.getItem('lifestyleHabits') || '{}');
      const dietNutrition = JSON.parse(localStorage.getItem('dietNutrition') || '{}');
      const plantInteraction = JSON.parse(localStorage.getItem('plantInteraction') || '{}');

      setUserProfile({
        basicIdentity,
        locationHousing,
        lifestyleHabits,
        dietNutrition,
        plantInteraction
      });
    } catch (error) {
      console.error('Error loading user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSummaryTags = () => {
    const tags = [];
    
    if (userProfile?.dietNutrition?.dietStyle) {
      tags.push(userProfile.dietNutrition.dietStyle);
    }
    
    if (userProfile?.plantInteraction?.plantGrower === 'Yes') {
      tags.push('Plant Grower');
    }
    
    if (userProfile?.plantInteraction?.herbalExtractUser === 'Yes') {
      tags.push('Herbal Extract User');
    }
    
    if (userProfile?.basicIdentity?.parentingStatus === 'Yes') {
      const childrenCount = userProfile.basicIdentity.childrenCount || '2';
      tags.push(`Parent of ${childrenCount}`);
    }
    
    if (userProfile?.lifestyleHabits?.activityLevel) {
      tags.push(userProfile.lifestyleHabits.activityLevel);
    }

    return tags;
  };

  const tabs = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'logs', label: 'Logs', icon: '📊' },
    { id: 'search', label: 'Search History', icon: '🔍' },
    { id: 'survey', label: 'Survey History', icon: '📋' },
    { id: 'community', label: 'Community', icon: '👥' }
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header Start */}
      <Header 
        user={user} 
        userProfile={userProfile}
        summaryTags={generateSummaryTags()}
      />
      {/* Header End */}
      <main className="user-dashboard">
        <div className="container-fluid">

        {/* Tabs Navigation */}
        <div className="dashboard-tabs">
          <div className="row">
            <div className="col-12">
              <ul className="nav nav-tabs dashboard-nav-tabs" role="tablist">
                {tabs.map((tab) => (
                  <li className="nav-item" key={tab.id}>
                    <button
                      className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                      type="button"
                    >
                      <span className="tab-icon">{tab.icon}</span>
                      <span className="tab-label">{tab.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="tab-content dashboard-content">
          <div className="row">
            <div className="col-12">
              {activeTab === 'about' && (
                <AboutMeTab userProfile={userProfile} basicIdentityData={basicIdentityData} locationHousingData={locationHousingData} educationOccupationData={educationOccupationData} lifestyleHabitsData={lifestyleHabitsData} dietNutritionData={dietNutritionData} plantInteractionData={plantInteractionData} socialSubstanceData={socialSubstanceData} technologyAccessData={technologyAccessData} />
              )}
              {activeTab === 'logs' && (
                <LogsTab user={user} />
              )}
              {activeTab === 'search' && (
                <SearchHistoryTab user={user} />
              )}
              {activeTab === 'survey' && (
                <SurveyHistoryTab user={user} />
              )}
              {activeTab === 'community' && (
                <CommunityTab user={user} />
              )}
            </div>
          </div>
        </div>
      </div>
      </main>

      <style jsx>{`
        .user-dashboard {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }
          header.main-header {
          position: unset;
          }

        .dashboard-tabs {
          background: white;
          border-bottom: 1px solid #dee2e6;
          margin-bottom: 2rem;
        }

        .dashboard-nav-tabs {
          border-bottom: none;
          margin-bottom: 0;
        }

        .dashboard-nav-tabs .nav-link {
          border: none;
          border-radius: 0;
          padding: 1rem 1.5rem;
          color: #6c757d;
          font-weight: 500;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .dashboard-nav-tabs .nav-link:hover {
          color: #007bff;
          background-color: #f8f9fa;
        }

        .dashboard-nav-tabs .nav-link.active {
          color: #007bff;
          background-color: white;
          border-bottom: 3px solid #007bff;
        }

        .tab-icon {
          font-size: 1.2rem;
        }

        .tab-label {
          font-size: 0.9rem;
        }

        .dashboard-content {
          padding: 0 1rem;
          background: white;
          border-radius: 15px;
          box-shadow: 0 4px 20px rgba(32, 41, 47, 0.1);
          margin: 0 1rem;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .dashboard-content {
            margin: 0 0.5rem;
            border-radius: 10px;
          }

          .dashboard-nav-tabs .nav-link {
            padding: 0.75rem 1rem;
            font-size: 0.85rem;
          }
          
          .tab-icon {
            font-size: 1rem;
          }
          
          .tab-label {
            display: none;
          }
        }
      `}</style>
     <Footer />
    </>
  );
};

export default UserDashboard;
