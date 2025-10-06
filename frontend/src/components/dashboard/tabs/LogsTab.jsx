'use client';

import { useState, useEffect } from 'react';

const LogsTab = ({ user }) => {
  const [activeLogType, setActiveLogType] = useState('diet');
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const logTypes = [
    { id: 'diet', name: 'Diet Log', icon: '🥗', color: '#28a745' },
    { id: 'wellness', name: 'Wellness Symptoms', icon: '🏥', color: '#dc3545' },
    { id: 'lifestyle', name: 'Lifestyle Activities', icon: '🏃‍♂️', color: '#007bff' },
    { id: 'plant-growth', name: 'Plant Growth', icon: '🌱', color: '#28a745' },
    { id: 'plant-extract', name: 'Plant Extract Use', icon: '🧪', color: '#6f42c1' },
    { id: 'parenting', name: 'Parenting & Family', icon: '👨‍👩‍👧‍👦', color: '#fd7e14' }
  ];

  const mockLogs = {
    diet: [
      { id: 1, date: '2024-01-15', meal: 'Breakfast', food: 'Oatmeal with berries', notes: 'Feeling energized' },
      { id: 2, date: '2024-01-15', meal: 'Lunch', food: 'Quinoa salad', notes: 'Good protein intake' },
      { id: 3, date: '2024-01-14', meal: 'Dinner', food: 'Grilled salmon', notes: 'Omega-3 rich meal' }
    ],
    wellness: [
      { id: 1, date: '2024-01-15', symptom: 'Headache', severity: 'Mild', notes: 'Took herbal tea' },
      { id: 2, date: '2024-01-14', symptom: 'Fatigue', severity: 'Moderate', notes: 'Need more sleep' }
    ],
    lifestyle: [
      { id: 1, date: '2024-01-15', activity: 'Morning Walk', duration: '30 min', notes: 'Fresh air and exercise' },
      { id: 2, date: '2024-01-14', activity: 'Yoga', duration: '45 min', notes: 'Stress relief session' }
    ],
    'plant-growth': [
      { id: 1, date: '2024-01-15', plant: 'Basil', action: 'Watered', notes: 'Soil moist, looking healthy' },
      { id: 2, date: '2024-01-14', plant: 'Tomato', action: 'Pruned', notes: 'Removed dead leaves' }
    ],
    'plant-extract': [
      { id: 1, date: '2024-01-15', extract: 'Echinacea', dosage: '500mg', notes: 'Immune support' },
      { id: 2, date: '2024-01-14', extract: 'Turmeric', dosage: '1000mg', notes: 'Anti-inflammatory' }
    ],
    parenting: [
      { id: 1, date: '2024-01-15', activity: 'Family dinner', notes: 'Kids tried new vegetables' },
      { id: 2, date: '2024-01-14', activity: 'Outdoor play', notes: 'Garden exploration with children' }
    ]
  };

  useEffect(() => {
    loadLogs();
  }, [activeLogType]);

  const loadLogs = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLogs(mockLogs[activeLogType] || []);
      setLoading(false);
    }, 500);
  };

  const handleAddLog = () => {
    // This would open a modal or navigate to add log page
    console.log('Add new log for:', activeLogType);
  };

  const getLogColumns = () => {
    const columnMap = {
      diet: ['Date', 'Meal', 'Food', 'Notes'],
      wellness: ['Date', 'Symptom', 'Severity', 'Notes'],
      lifestyle: ['Date', 'Activity', 'Duration', 'Notes'],
      'plant-growth': ['Date', 'Plant', 'Action', 'Notes'],
      'plant-extract': ['Date', 'Extract', 'Dosage', 'Notes'],
      parenting: ['Date', 'Activity', 'Notes']
    };
    return columnMap[activeLogType] || [];
  };

  const getLogData = (log) => {
    const dataMap = {
      diet: [log.date, log.meal, log.food, log.notes],
      wellness: [log.date, log.symptom, log.severity, log.notes],
      lifestyle: [log.date, log.activity, log.duration, log.notes],
      'plant-growth': [log.date, log.plant, log.action, log.notes],
      'plant-extract': [log.date, log.extract, log.dosage, log.notes],
      parenting: [log.date, log.activity, log.notes]
    };
    return dataMap[activeLogType] || [];
  };

  return (
    <div className="logs-tab">
      <div className="tab-header">
        <h2>Personal Logs</h2>
        <p>Track your daily activities, health, and plant interactions</p>
      </div>

      <div className="logs-container">
        {/* Log Type Selector */}
        <div className="log-type-selector">
          {logTypes.map((type) => (
            <button
              key={type.id}
              className={`log-type-btn ${activeLogType === type.id ? 'active' : ''}`}
              onClick={() => setActiveLogType(type.id)}
              style={{ '--color': type.color }}
            >
              <span className="log-icon">{type.icon}</span>
              <span className="log-name">{type.name}</span>
            </button>
          ))}
        </div>

        {/* Log Content */}
        <div className="log-content">
          <div className="log-header">
            <h3>{logTypes.find(t => t.id === activeLogType)?.name} Logs</h3>
            <button className="add-log-btn" onClick={handleAddLog}>
              <i className="fas fa-plus"></i>
              Add New Entry
            </button>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p>Loading logs...</p>
            </div>
          ) : logs.length > 0 ? (
            <div className="logs-table-container">
              <table className="logs-table">
                <thead>
                  <tr>
                    {getLogColumns().map((column, index) => (
                      <th key={index}>{column}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id}>
                      {getLogData(log).map((data, index) => (
                        <td key={index}>{data}</td>
                      ))}
                      <td>
                        <div className="action-buttons">
                          <button className="btn-edit" title="Edit">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="btn-delete" title="Delete">
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="fas fa-clipboard-list"></i>
              </div>
              <h4>No logs yet</h4>
              <p>Start tracking your {logTypes.find(t => t.id === activeLogType)?.name.toLowerCase()} activities</p>
              <button className="add-first-log-btn" onClick={handleAddLog}>
                <i className="fas fa-plus"></i>
                Add Your First Entry
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .logs-tab {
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

        .logs-container {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .log-type-selector {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .log-type-btn {
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 12px;
          padding: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .log-type-btn:hover {
          border-color: var(--color);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .log-type-btn.active {
          border-color: var(--color);
          background: var(--color);
          color: white;
        }

        .log-icon {
          font-size: 2rem;
        }

        .log-name {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .log-content {
          border-top: 1px solid #e9ecef;
          padding-top: 2rem;
        }

        .log-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .log-header h3 {
          color: #2c3e50;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }

        .add-log-btn {
          background: #007bff;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.75rem 1.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .add-log-btn:hover {
          background: #0056b3;
          transform: translateY(-1px);
        }

        .loading-state {
          text-align: center;
          padding: 3rem;
          color: #6c757d;
        }

        .logs-table-container {
          overflow-x: auto;
        }

        .logs-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }

        .logs-table th,
        .logs-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid #e9ecef;
        }

        .logs-table th {
          background: #f8f9fa;
          font-weight: 600;
          color: #495057;
        }

        .logs-table tbody tr:hover {
          background: #f8f9fa;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .btn-edit,
        .btn-delete {
          background: none;
          border: none;
          padding: 0.5rem;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-edit {
          color: #007bff;
        }

        .btn-edit:hover {
          background: #e3f2fd;
        }

        .btn-delete {
          color: #dc3545;
        }

        .btn-delete:hover {
          background: #f8d7da;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #6c757d;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state h4 {
          color: #495057;
          margin-bottom: 0.5rem;
        }

        .add-first-log-btn {
          background: #28a745;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.75rem 1.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .add-first-log-btn:hover {
          background: #218838;
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .log-type-selector {
            grid-template-columns: repeat(2, 1fr);
          }

          .log-header {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }

          .logs-table {
            font-size: 0.9rem;
          }

          .logs-table th,
          .logs-table td {
            padding: 0.75rem 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LogsTab;
