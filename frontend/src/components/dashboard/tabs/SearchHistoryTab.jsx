'use client';

import { useState, useEffect } from 'react';

const SearchHistoryTab = ({ user }) => {
  const [searchHistory, setSearchHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // Mock search history data
  const mockSearchHistory = [
    {
      id: 1,
      query: 'How to grow basil indoors',
      timestamp: '2024-01-15T10:30:00Z',
      category: 'Plant Care',
      resultsCount: 12,
      saved: false
    },
    {
      id: 2,
      query: 'Benefits of turmeric for inflammation',
      timestamp: '2024-01-14T15:45:00Z',
      category: 'Herbal Medicine',
      resultsCount: 8,
      saved: true
    },
    {
      id: 3,
      query: 'Vegan protein sources for plant-based diet',
      timestamp: '2024-01-13T09:15:00Z',
      category: 'Nutrition',
      resultsCount: 15,
      saved: false
    },
    {
      id: 4,
      query: 'Companion planting for tomatoes',
      timestamp: '2024-01-12T14:20:00Z',
      category: 'Gardening',
      resultsCount: 6,
      saved: true
    },
    {
      id: 5,
      query: 'Meditation techniques for stress relief',
      timestamp: '2024-01-11T16:30:00Z',
      category: 'Wellness',
      resultsCount: 10,
      saved: false
    }
  ];

  useEffect(() => {
    loadSearchHistory();
  }, []);

  useEffect(() => {
    filterHistory();
  }, [searchHistory, searchTerm, dateFilter]);

  const loadSearchHistory = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSearchHistory(mockSearchHistory);
      setLoading(false);
    }, 500);
  };

  const filterHistory = () => {
    let filtered = [...searchHistory];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by date
    if (dateFilter !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateFilter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        default:
          break;
      }

      if (dateFilter !== 'all') {
        filtered = filtered.filter(item => new Date(item.timestamp) >= filterDate);
      }
    }

    setFilteredHistory(filtered);
  };

  const handleSaveSearch = (id) => {
    setSearchHistory(prev => 
      prev.map(item => 
        item.id === id ? { ...item, saved: !item.saved } : item
      )
    );
  };

  const handleDeleteSearch = (id) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all search history?')) {
      setSearchHistory([]);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Plant Care': '🌱',
      'Herbal Medicine': '🧪',
      'Nutrition': '🥗',
      'Gardening': '🌿',
      'Wellness': '🏥',
      'General': '🔍'
    };
    return iconMap[category] || '🔍';
  };

  return (
    <div className="search-history-tab">
      <div className="tab-header">
        <h2>Search History</h2>
        <p>Your previous searches and AI interactions</p>
      </div>

      <div className="search-history-container">
        {/* Filters */}
        <div className="filters-section">
          <div className="search-filter">
            <div className="search-input-group">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search your history..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="date-filter">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="date-select"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Past Week</option>
              <option value="month">Past Month</option>
            </select>
          </div>

          <div className="filter-actions">
            <button className="clear-all-btn" onClick={handleClearAll}>
              <i className="fas fa-trash"></i>
              Clear All
            </button>
          </div>
        </div>

        {/* Search History List */}
        <div className="history-content">
          {loading ? (
            <div className="loading-state">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p>Loading search history...</p>
            </div>
          ) : filteredHistory.length > 0 ? (
            <div className="history-list">
              {filteredHistory.map((search) => (
                <div key={search.id} className="history-item">
                  <div className="search-info">
                    <div className="search-header">
                      <span className="category-icon">
                        {getCategoryIcon(search.category)}
                      </span>
                      <span className="category">{search.category}</span>
                      <span className="timestamp">{formatDate(search.timestamp)}</span>
                    </div>
                    <h4 className="search-query">{search.query}</h4>
                    <div className="search-meta">
                      <span className="results-count">
                        <i className="fas fa-list"></i>
                        {search.resultsCount} results
                      </span>
                    </div>
                  </div>
                  
                  <div className="search-actions">
                    <button
                      className={`action-btn ${search.saved ? 'saved' : 'save'}`}
                      onClick={() => handleSaveSearch(search.id)}
                      title={search.saved ? 'Remove from saved' : 'Save search'}
                    >
                      <i className={`fas ${search.saved ? 'fa-bookmark' : 'fa-bookmark'}`}></i>
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDeleteSearch(search.id)}
                      title="Delete search"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="fas fa-search"></i>
              </div>
              <h4>No search history found</h4>
              <p>
                {searchTerm || dateFilter !== 'all' 
                  ? 'Try adjusting your filters to see more results'
                  : 'Start searching to see your history here'
                }
              </p>
            </div>
          )}
        </div>

        {/* Saved Searches Section */}
        {searchHistory.some(item => item.saved) && (
          <div className="saved-searches">
            <h3>
              <i className="fas fa-bookmark"></i>
              Saved Searches
            </h3>
            <div className="saved-list">
              {searchHistory
                .filter(item => item.saved)
                .map((search) => (
                  <div key={search.id} className="saved-item">
                    <span className="saved-query">{search.query}</span>
                    <button
                      className="remove-saved-btn"
                      onClick={() => handleSaveSearch(search.id)}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .search-history-tab {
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

        .search-history-container {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .filters-section {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .search-filter {
          flex: 1;
          min-width: 300px;
        }

        .search-input-group {
          position: relative;
        }

        .search-input-group i {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #6c757d;
        }

        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 3rem;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #007bff;
        }

        .date-filter {
          min-width: 150px;
        }

        .date-select {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          font-size: 1rem;
          background: white;
        }

        .filter-actions {
          display: flex;
          gap: 0.5rem;
        }

        .clear-all-btn {
          background: #dc3545;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.75rem 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .clear-all-btn:hover {
          background: #c82333;
        }

        .history-content {
          margin-bottom: 2rem;
        }

        .loading-state {
          text-align: center;
          padding: 3rem;
          color: #6c757d;
        }

        .history-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .history-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 1.5rem;
          border: 1px solid #e9ecef;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .history-item:hover {
          border-color: #007bff;
          box-shadow: 0 2px 10px rgba(0, 123, 255, 0.1);
        }

        .search-info {
          flex: 1;
        }

        .search-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .category-icon {
          font-size: 1.2rem;
        }

        .category {
          background: #e9ecef;
          color: #495057;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .timestamp {
          color: #6c757d;
          font-size: 0.9rem;
          margin-left: auto;
        }

        .search-query {
          color: #2c3e50;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
        }

        .search-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .results-count {
          color: #6c757d;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .search-actions {
          display: flex;
          gap: 0.5rem;
          margin-left: 1rem;
        }

        .action-btn {
          background: none;
          border: 1px solid #e9ecef;
          border-radius: 6px;
          padding: 0.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #6c757d;
        }

        .action-btn:hover {
          background: #f8f9fa;
        }

        .action-btn.saved {
          color: #ffc107;
          border-color: #ffc107;
        }

        .action-btn.delete:hover {
          color: #dc3545;
          border-color: #dc3545;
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

        .saved-searches {
          border-top: 1px solid #e9ecef;
          padding-top: 2rem;
        }

        .saved-searches h3 {
          color: #2c3e50;
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .saved-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .saved-item {
          background: #e3f2fd;
          color: #1976d2;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
        }

        .remove-saved-btn {
          background: none;
          border: none;
          color: #1976d2;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .remove-saved-btn:hover {
          background: #bbdefb;
        }

        @media (max-width: 768px) {
          .filters-section {
            flex-direction: column;
            align-items: stretch;
          }

          .search-filter {
            min-width: auto;
          }

          .history-item {
            flex-direction: column;
            gap: 1rem;
          }

          .search-actions {
            margin-left: 0;
            justify-content: flex-end;
          }

          .search-header {
            flex-wrap: wrap;
          }

          .timestamp {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchHistoryTab;
