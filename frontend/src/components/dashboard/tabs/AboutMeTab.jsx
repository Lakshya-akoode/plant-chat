'use client';

import { useState, useEffect } from 'react';
import { getBasicidentityById } from '../../../api/frontend/basicidentity';
import { getLocationHousingById } from '../../../api/frontend/locationhousing';

const AboutMeTab = ({ userProfile }) => {
  const [basicIdentityData, setBasicIdentityData] = useState(null);
  const [locationHousingData, setLocationHousingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        const userId = userData._id;
        
        if (userId) {
          // Fetch basic identity data
          try {
            const basicIdentityResponse = await getBasicidentityById(userId);
            if (basicIdentityResponse.status === 'success' && basicIdentityResponse.data) {
              setBasicIdentityData(basicIdentityResponse.data);
            }
          } catch (err) {
            console.error('Error fetching basic identity data:', err);
            // Don't set error for basic identity, as it might not exist yet
          }

          // Fetch location housing data
          try {
            const locationHousingResponse = await getLocationHousingById(userId);
            if (locationHousingResponse.status === 'success' && locationHousingResponse.data) {
              setLocationHousingData(locationHousingResponse.data);
            }
          } catch (err) {
            console.error('Error fetching location housing data:', err);
            // Don't set error for location housing, as it might not exist yet
          }
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDemographicsData = () => {
    if (!basicIdentityData && !locationHousingData) return {};

    const basicIdentity = basicIdentityData || {};
    const locationHousing = locationHousingData || {};
    const lifestyleHabits = userProfile?.lifestyleHabits || {};
    const dietNutrition = userProfile?.dietNutrition || {};
    const plantInteraction = userProfile?.plantInteraction || {};

    return {
      // Basic Demographics - Updated to match BasicIdentityTab fields
      fullName: basicIdentity.fullName || 'Not specified',
      dateOfBirth: basicIdentity.dateOfBirth || 'Not specified',
      gender: basicIdentity.genderIdentity || 'Not specified',
      genderOther: basicIdentity.genderOther || '',
      ethnicity: Array.isArray(basicIdentity.ethnicity) ? basicIdentity.ethnicity.join(', ') : (basicIdentity.ethnicity || 'Not specified'),
      ethnicityOther: basicIdentity.ethnicityOther || '',
      maritalStatus: basicIdentity.maritalStatus || 'Not specified',
      maritalStatusOther: basicIdentity.maritalStatusOther || '',
      numberOfChildren: basicIdentity.numberOfChildren || 'Not specified',
      agesOfChildren: Array.isArray(basicIdentity.agesOfChildren) ? basicIdentity.agesOfChildren.join(', ') : (basicIdentity.agesOfChildren || ''),
      educationLevel: basicIdentity.educationLevel || 'Not specified',
      occupation: basicIdentity.occupation || 'Not specified',
      
      // Location & Housing - Updated to match LocationHousingTab fields
      country: locationHousing.country || 'Not specified',
      state: locationHousing.state || 'Not specified',
      city: locationHousing.city || 'Not specified',
      zipCode: locationHousing.zipCode || 'Not specified',
      livingEnvironment: locationHousing.livingEnvironment || 'Not specified',
      livingEnvironmentOther: locationHousing.livingEnvironmentOther || '',
      housingType: locationHousing.housingType || 'Not specified',
      housingTypeOther: locationHousing.housingTypeOther || '',
      homeOwnership: locationHousing.homeOwnership || 'Not specified',
      homeOwnershipOther: locationHousing.homeOwnershipOther || '',
      householdSize: locationHousing.householdSize || 'Not specified',
      petsInHousehold: locationHousing.petsInHousehold || 'Not specified',
      petsDetails: locationHousing.petsDetails || '',
      petsOther: locationHousing.petsOther || '',
      
      // Lifestyle
      activityLevel: lifestyleHabits.activityLevel || 'Not specified',
      sleepHours: lifestyleHabits.sleepHours || 'Not specified',
      stressLevel: lifestyleHabits.stressLevel || 'Not specified',
      socialActivity: lifestyleHabits.socialActivity || 'Not specified',
      
      // Diet
      dietStyle: dietNutrition.dietStyle || 'Not specified',
      mealFrequency: dietNutrition.mealFrequency || 'Not specified',
      waterIntake: dietNutrition.waterIntake || 'Not specified',
      supplementUse: dietNutrition.supplementUse || 'Not specified',
      
      // Plant Interaction
      plantGrower: plantInteraction.plantGrower || 'Not specified',
      herbalExtractUser: plantInteraction.herbalExtractUser || 'Not specified',
      plantKnowledge: plantInteraction.plantKnowledge || 'Not specified',
      gardeningExperience: plantInteraction.gardeningExperience || 'Not specified'
    };
  };

  const demographics = getDemographicsData();

  if (loading) {
    return (
      <div className="about-me-tab">
        <div className="tab-header">
          <h2>About Me</h2>
          <p>Loading your profile information...</p>
        </div>
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="about-me-tab">
        <div className="tab-header">
          <h2>About Me</h2>
          <p>Error loading profile information</p>
        </div>
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: 'Personal Information',
      icon: '👤',
      fields: [
        { label: 'Full Name', value: demographics.fullName },
        { label: 'Date of Birth', value: demographics.dateOfBirth },
        { label: 'Gender', value: demographics.gender },
        ...(demographics.genderOther ? [{ label: 'Gender (Other)', value: demographics.genderOther }] : []),
        { label: 'Ethnicity', value: demographics.ethnicity },
        ...(demographics.ethnicityOther ? [{ label: 'Ethnicity (Other)', value: demographics.ethnicityOther }] : []),
        { label: 'Marital Status', value: demographics.maritalStatus },
        ...(demographics.maritalStatusOther ? [{ label: 'Marital Status (Other)', value: demographics.maritalStatusOther }] : []),
        { label: 'Number of Children', value: demographics.numberOfChildren },
        ...(demographics.agesOfChildren ? [{ label: 'Ages of Children', value: demographics.agesOfChildren }] : [])
      ]
    },
   
    {
      title: 'Location & Housing',
      icon: '🏠',
      fields: [
        { label: 'Country', value: demographics.country },
        { label: 'State/Province', value: demographics.state },
        { label: 'City', value: demographics.city },
        { label: 'ZIP/Postal Code', value: demographics.zipCode },
        { label: 'Living Environment', value: demographics.livingEnvironment },
        ...(demographics.livingEnvironmentOther ? [{ label: 'Living Environment (Other)', value: demographics.livingEnvironmentOther }] : []),
        { label: 'Housing Type', value: demographics.housingType },
        ...(demographics.housingTypeOther ? [{ label: 'Housing Type (Other)', value: demographics.housingTypeOther }] : []),
        { label: 'Home Ownership', value: demographics.homeOwnership },
        ...(demographics.homeOwnershipOther ? [{ label: 'Home Ownership (Other)', value: demographics.homeOwnershipOther }] : []),
        { label: 'Household Size', value: demographics.householdSize },
        { label: 'Pets in Household', value: demographics.petsInHousehold },
        ...(demographics.petsDetails ? [{ label: 'Pet Details', value: demographics.petsDetails }] : []),
        ...(demographics.petsOther ? [{ label: 'Pet Type (Other)', value: demographics.petsOther }] : [])
      ]
    },
    {
      title: 'Education & Career',
      icon: '🎓',
      fields: [
        { label: 'Education Level', value: demographics.educationLevel },
        { label: 'Occupation', value: demographics.occupation }
      ]
    },
    {
      title: 'Lifestyle & Habits',
      icon: '🏃‍♂️',
      fields: [
        { label: 'Activity Level', value: demographics.activityLevel },
        { label: 'Sleep Hours', value: demographics.sleepHours },
        { label: 'Stress Level', value: demographics.stressLevel },
        { label: 'Social Activity', value: demographics.socialActivity }
      ]
    },
    {
      title: 'Diet & Nutrition',
      icon: '🥗',
      fields: [
        { label: 'Diet Style', value: demographics.dietStyle },
        { label: 'Meal Frequency', value: demographics.mealFrequency },
        { label: 'Water Intake', value: demographics.waterIntake },
        { label: 'Supplement Use', value: demographics.supplementUse }
      ]
    },
    {
      title: 'Plant Interaction',
      icon: '🌱',
      fields: [
        { label: 'Plant Grower', value: demographics.plantGrower },
        { label: 'Herbal Extract User', value: demographics.herbalExtractUser },
        { label: 'Plant Knowledge', value: demographics.plantKnowledge },
        { label: 'Gardening Experience', value: demographics.gardeningExperience }
      ]
    }
  ];

  return (
    <div className="about-me-tab">
      <div className="tab-header">
        <h2>About Me</h2>
        <p>Your profile information based on questionnaire responses</p>
      </div>

      <div className="demographics-grid">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="demographic-section">
            <div className="section-header">
              <span className="section-icon">{section.icon}</span>
              <h3>{section.title}</h3>
            </div>
            <div className="section-content">
              {section.fields.map((field, fieldIndex) => (
                <div key={fieldIndex} className="field-item">
                  <span className="field-label">{field.label}:</span>
                  <span className={`field-value ${field.value === 'Not specified' ? 'not-specified' : ''}`}>
                    {field.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="completion-status">
        <div className="status-card">
          <div className="status-header">
            <i className="fas fa-chart-pie"></i>
            <h4>Profile Completion</h4>
          </div>
          <div className="completion-bar">
            <div className="completion-fill" style={{ width: '75%' }}></div>
          </div>
          <p className="completion-text">75% Complete</p>
          <p className="completion-note">
            Complete more sections to get personalized recommendations
          </p>
        </div>
      </div>

      <style jsx>{`
        .about-me-tab {
          padding: 2rem 0;
        }

        .tab-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .tab-header h2 {
          color: #2c3e50;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .tab-header p {
          color: #6c757d;
          font-size: 1.1rem;
        }

        .demographics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .demographic-section {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          border: 1px solid #e9ecef;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid #f8f9fa;
        }

        .section-icon {
          font-size: 1.5rem;
        }

        .section-header h3 {
          color: #2c3e50;
          font-size: 1.3rem;
          font-weight: 600;
          margin: 0;
        }

        .section-content {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .field-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0;
          border-bottom: 1px solid #f8f9fa;
        }

        .field-item:last-child {
          border-bottom: none;
        }

        .field-label {
          font-weight: 600;
          color: #495057;
          flex: 1;
        }

        .field-value {
          color: #2c3e50;
          text-align: right;
          flex: 1;
        }

        .field-value.not-specified {
          color: #6c757d;
          font-style: italic;
        }

        .completion-status {
          display: flex;
          justify-content: center;
        }

        .status-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 2rem;
          border-radius: 15px;
          text-align: center;
          max-width: 400px;
          width: 100%;
        }

        .status-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .status-header i {
          font-size: 1.5rem;
        }

        .status-header h4 {
          margin: 0;
          font-size: 1.3rem;
          font-weight: 600;
        }

        .completion-bar {
          background: rgba(255, 255, 255, 0.2);
          height: 8px;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 1rem;
        }

        .completion-fill {
          background: white;
          height: 100%;
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .completion-text {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .completion-note {
          font-size: 0.9rem;
          opacity: 0.9;
          margin: 0;
        }

        @media (max-width: 768px) {
          .demographics-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .demographic-section {
            padding: 1rem;
          }

          .field-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
          }

          .field-value {
            text-align: left;
          }

          .tab-header h2 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutMeTab;
