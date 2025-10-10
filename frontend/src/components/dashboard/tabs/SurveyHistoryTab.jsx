'use client';

import { useState, useEffect } from 'react';
import { getDietlogHistoryById } from "../../../api/frontend/dietloghistory";
import { getWellnessSymptomLogHistoryById } from "../../../api/frontend/wellnesssymptomloghistory";
import { getLifestylelogHistoryById } from "../../../api/frontend/lifestyleloghistory";
import { getPlantGrowthlogHistoryById } from "../../../api/frontend/plantgrowthloghistory";
import { getPlantExtractlogHistoryById } from "../../../api/frontend/plantextracthistory";
import { getParentinglogHistoryById } from "../../../api/frontend/parentinghistory";



const SurveyHistoryTab = ({ user }) => {
  const [activeLogType, setActiveLogType] = useState('diet');
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(false);

  const logTypes = [
    { id: 'diet', name: 'Diet Log History', icon: '🥗', color: '#28a745' },
    { id: 'wellness', name: 'Wellness History', icon: '🏥', color: '#dc3545' },
    { id: 'lifestyle', name: 'Lifestyle History', icon: '🏃‍♂️', color: '#007bff' },
    { id: 'plant-growth', name: 'Plant Growth History', icon: '🌱', color: '#28a745' },
    { id: 'plant-extract', name: 'Plant Extract History', icon: '🧪', color: '#6f42c1' },
    { id: 'parenting', name: 'Parenting History', icon: '👨‍👩‍👧‍👦', color: '#fd7e14' }
  ];

  useEffect(() => {
    if (activeLogType === 'diet') {
      loadDietLogHistory();
    } else if (activeLogType === 'wellness') {
      loadWellnessLogHistory();
    } else if (activeLogType === 'lifestyle') {
      loadLifestyleLogHistory();
    } else if (activeLogType === 'plant-growth') {
      loadPlantGrowthLogHistory();
    } else if (activeLogType === 'plant-extract') {
      loadPlantExtractLogHistory();
    } else if (activeLogType === 'parenting') {
      loadParentingLogHistory();
    }
  }, [activeLogType]);

  const loadDietLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getDietlogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Diet log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No diet log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const loadWellnessLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getWellnessSymptomLogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Wellness symptom log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No wellness symptom log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const loadLifestyleLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getLifestylelogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Lifestyle activity log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No lifestyle activity log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const loadPlantGrowthLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getPlantGrowthlogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Plant growth log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No plant growth log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const loadPlantExtractLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getPlantExtractLogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Plant extract use log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No plant extract use log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const loadParentingLogHistory = async () => {
    setLoading(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData._id;
      
      if (userId) {
        const response = await getParentinglogHistoryById(userId);
        if (response.status === 'success' && response.data) {
          console.log('Parenting family log history loaded:', response.data);
          setHistoryData(Array.isArray(response.data) ? response.data : [response.data]);
        }
      }
    } catch (error) {
      console.log('No parenting family log history found for user:', error.message);
      setHistoryData([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="survey-history-tab">
      <div className="tab-header">
        <h2>Survey History</h2>
        <p>View your historical log entries</p>
      </div>

      {/* Log Type Tabs */}
      <div className="log-types">
        {logTypes.map(type => (
          <button
            key={type.id}
            className={`log-type-btn ${activeLogType === type.id ? 'active' : ''}`}
            onClick={() => setActiveLogType(type.id)}
            style={{
              borderColor: activeLogType === type.id ? type.color : 'transparent',
              color: activeLogType === type.id ? type.color : '#6c757d'
            }}
          >
            <span className="log-icon">{type.icon}</span>
            <span className="log-name">{type.name}</span>
          </button>
        ))}
      </div>

      {/* History Content */}
      <div className="history-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p>Loading history...</p>
          </div>
        ) : historyData.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-inbox" style={{ fontSize: '3rem', color: '#6c757d', marginBottom: '1rem' }}></i>
            <h3>No History Found</h3>
            <p>You haven't logged any {logTypes.find(t => t.id === activeLogType)?.name.toLowerCase()} entries yet.</p>
          </div>
        ) : (
          <div className="history-list">
            <h3>{logTypes.find(t => t.id === activeLogType)?.name}</h3>
            <div className="history-items">
              {historyData.map((item, index) => (
                <div key={item._id || index} className="history-card">
                  <div className="history-header">
                    <span className="history-date">
                      <i className="fas fa-calendar"></i>
                      {formatDate(item.createdAt || item.date)}
                    </span>
                    {item.updatedAt && item.updatedAt !== item.createdAt && (
                      <span className="history-updated">
                        <i className="fas fa-edit"></i>
                        Updated: {formatDate(item.updatedAt)}
                      </span>
                    )}
                  </div>
                  
                  <div className="history-details">
                    {activeLogType === 'diet' && (
                      <>
                        {item.mealType && <div className="detail-row"><strong>Meal Type:</strong> {item.mealType}</div>}
                        {item.dietaryPreference && <div className="detail-row"><strong>Dietary Preference:</strong> {item.dietaryPreference}</div>}
                        {item.supplementUse && <div className="detail-row"><strong>Supplement Use:</strong> {item.supplementUse}</div>}
                        {item.supplementUseOther && <div className="detail-row"><strong>Supplement (Other):</strong> {item.supplementUseOther}</div>}
                        {item.wholeOrProcessedFood && <div className="detail-row"><strong>Whole/Processed Food:</strong> {item.wholeOrProcessedFood}</div>}
                        {item.foodQualityRating && <div className="detail-row"><strong>Food Quality Rating:</strong> {item.foodQualityRating}/10</div>}
                        {item.nutrientDiversityScore && <div className="detail-row"><strong>Nutrient Diversity Score:</strong> {item.nutrientDiversityScore}/10</div>}
                      </>
                    )}
                    
                    {activeLogType === 'wellness' && (
                      <>
                        {item.fatigue && <div className="detail-row"><strong>Fatigue Level:</strong> {item.fatigue}/10</div>}
                        {item.pain && <div className="detail-row"><strong>Pain Level:</strong> {item.pain}/10</div>}
                        {item.anxiety && <div className="detail-row"><strong>Anxiety Level:</strong> {item.anxiety}/10</div>}
                        {item.moodSwings && <div className="detail-row"><strong>Mood Swings:</strong> {item.moodSwings}/10</div>}
                        {item.digestion && <div className="detail-row"><strong>Digestion:</strong> {item.digestion}/10</div>}
                        {item.inflammation && <div className="detail-row"><strong>Inflammation:</strong> {item.inflammation}/10</div>}
                        {item.skinCondition && <div className="detail-row"><strong>Skin Condition:</strong> {item.skinCondition}/10</div>}
                        {item.stressToleranceRating && <div className="detail-row"><strong>Stress Tolerance:</strong> {item.stressToleranceRating}/10</div>}
                      </>
                    )}
                    
                    {activeLogType === 'lifestyle' && (
                      <>
                        {item.exerciseType && <div className="detail-row"><strong>Exercise Type:</strong> {item.exerciseType}</div>}
                        {item.exerciseTypeOther && <div className="detail-row"><strong>Exercise (Other):</strong> {item.exerciseTypeOther}</div>}
                        {item.durationMinutes && <div className="detail-row"><strong>Duration:</strong> {item.durationMinutes} minutes</div>}
                        {item.perceivedExertion && <div className="detail-row"><strong>Perceived Exertion:</strong> {item.perceivedExertion}/10</div>}
                        {item.stressRatingBefore && <div className="detail-row"><strong>Stress Before:</strong> {item.stressRatingBefore}/10</div>}
                        {item.stressAfterExercise && <div className="detail-row"><strong>Stress After:</strong> {item.stressAfterExercise}/10</div>}
                        {item.sleepQualityRating && <div className="detail-row"><strong>Sleep Quality:</strong> {item.sleepQualityRating}/10</div>}
                        {item.dreamJournal && <div className="detail-row"><strong>Dream Journal:</strong> {item.dreamJournal}</div>}
                        {item.dreamJournalEntry && <div className="detail-row"><strong>Dream Entry:</strong> {item.dreamJournalEntry}</div>}
                        {item.activityLoadIndex && <div className="detail-row"><strong>Activity Load Index:</strong> {item.activityLoadIndex}/10</div>}
                      </>
                    )}
                    
                    {activeLogType === 'plant-growth' && (
                      <>
                        {item.plantType && <div className="detail-row"><strong>Plant Type:</strong> {item.plantType}</div>}
                        {item.environmentType && <div className="detail-row"><strong>Environment:</strong> {item.environmentType}</div>}
                        {item.soilType && <div className="detail-row"><strong>Soil Type:</strong> {item.soilType}</div>}
                        {item.fertilizersUsed && <div className="detail-row"><strong>Fertilizers Used:</strong> {item.fertilizersUsed}</div>}
                        {item.datePlanted && <div className="detail-row"><strong>Date Planted:</strong> {item.datePlanted}</div>}
                        {item.growthStage && <div className="detail-row"><strong>Growth Stage:</strong> {item.growthStage}</div>}
                        {item.wateringScheduleNotes && <div className="detail-row"><strong>Watering Schedule:</strong> {item.wateringScheduleNotes}</div>}
                        {item.lightExposureHours && <div className="detail-row"><strong>Light Exposure:</strong> {item.lightExposureHours} hours</div>}
                        {item.stressEvents && <div className="detail-row"><strong>Stress Events:</strong> {item.stressEvents}</div>}
                        {item.harvestDate && <div className="detail-row"><strong>Harvest Date:</strong> {item.harvestDate}</div>}
                        {item.growthSuccessRating && <div className="detail-row"><strong>Growth Success:</strong> {item.growthSuccessRating}/10</div>}
                        {item.stressEventsVsYield && <div className="detail-row"><strong>Stress vs Yield:</strong> {item.stressEventsVsYield}/10</div>}
                      </>
                    )}
                    
                    {activeLogType === 'plant-extract' && (
                      <>
                        {item.extractType && <div className="detail-row"><strong>Extract Type:</strong> {item.extractType}</div>}
                        {item.extractTypeOther && <div className="detail-row"><strong>Extract (Other):</strong> {item.extractTypeOther}</div>}
                        {item.doseSizeAndFrequency && <div className="detail-row"><strong>Dose & Frequency:</strong> {item.doseSizeAndFrequency}</div>}
                        {item.purpose && <div className="detail-row"><strong>Purpose:</strong> {item.purpose}</div>}
                        {item.purposeOther && <div className="detail-row"><strong>Purpose (Other):</strong> {item.purposeOther}</div>}
                        {item.preuseSymptoms && <div className="detail-row"><strong>Pre-use Symptoms:</strong> {item.preuseSymptoms}</div>}
                        {item.preuseSymptomsOther && <div className="detail-row"><strong>Pre-use (Other):</strong> {item.preuseSymptomsOther}</div>}
                        {item.postuseSymptoms && <div className="detail-row"><strong>Post-use Symptoms:</strong> {item.postuseSymptoms}</div>}
                        {item.postuseSymptomsOther && <div className="detail-row"><strong>Post-use (Other):</strong> {item.postuseSymptomsOther}</div>}
                        {item.beforeAfterDeltaScores && <div className="detail-row"><strong>Before/After Delta:</strong> {item.beforeAfterDeltaScores}</div>}
                      </>
                    )}
                    
                    {activeLogType === 'parenting' && (
                      <>
                        {item.numberOfChildren && <div className="detail-row"><strong>Number of Children:</strong> {item.numberOfChildren}</div>}
                        {item.ageRanges && <div className="detail-row"><strong>Age Ranges:</strong> {item.ageRanges}</div>}
                        {item.parentingSpecificNotes && <div className="detail-row"><strong>Parenting Notes:</strong> {item.parentingSpecificNotes}</div>}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .survey-history-tab {
          padding: 2rem 0;
        }

        .tab-header {
          text-align: center;
          margin-bottom: 2rem;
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

        .log-types {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .log-type-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: white;
          border: 2px solid transparent;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          font-weight: 500;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .log-type-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .log-type-btn.active {
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .log-icon {
          font-size: 1.2rem;
        }

        .history-content {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          min-height: 400px;
        }

        .loading-state {
          text-align: center;
          padding: 3rem;
          color: #6c757d;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #6c757d;
        }

        .empty-state h3 {
          color: #495057;
          margin-bottom: 0.5rem;
        }

        .history-list h3 {
          color: #2c3e50;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e9ecef;
        }

        .history-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .history-card {
          background: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 10px;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }

        .history-card:hover {
          border-color: #28a745;
          box-shadow: 0 4px 12px rgba(40, 167, 69, 0.1);
          transform: translateX(5px);
        }

        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid #dee2e6;
        }

        .history-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #495057;
          font-weight: 600;
        }

        .history-updated {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #6c757d;
          font-size: 0.9rem;
        }

        .history-details {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-row {
          color: #495057;
          font-size: 0.95rem;
          padding: 0.25rem 0;
        }

        .detail-row strong {
          color: #2c3e50;
          margin-right: 0.5rem;
        }

        @media (max-width: 768px) {
          .log-types {
            flex-direction: column;
          }

          .log-type-btn {
            width: 100%;
            justify-content: center;
          }

          .history-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SurveyHistoryTab;