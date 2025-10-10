'use client';

import { useState, useEffect } from 'react';
import { getCommunityTableData, addCommunityAPI, addCommunityReactAPI } from '../../../api/frontend/community';
import { toast } from 'react-toastify';
const CommunityTab = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('General');

  // Mock discussion posts data
  const mockPosts = [
      {
        id: 1,
      user: {
        name: 'Eati Sinha',
        avatar: 'E',
        avatarColor: 'orange'
      },
      content: 'hello',
      date: '9/24/2025',
      likes: 0,
      dislikes: 0
      },
      {
        id: 2,
      user: {
        name: 'SonalMittal',
        avatar: 'S',
        avatarColor: 'orange'
      },
      content: 'haha',
      date: '9/29/2025',
      likes: 0,
      dislikes: 0
      },
      {
        id: 3,
      user: {
        name: 'Vikalp Tyagi',
        avatar: 'V',
        avatarColor: 'yellow'
      },
      content: '..',
      date: '10/3/2025',
      likes: 0,
      dislikes: 0
    }
  ];

  

  // User role colors
  

  // Avatar colors
  const getAvatarColor = (colorName) => {
    switch (colorName) {
      case 'orange': return '#ff8c00';
      case 'yellow': return '#ffd700';
      case 'blue': return '#007bff';
      case 'green': return '#28a745';
      default: return '#6c757d';
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const response = await getCommunityTableData();
      console.log("data");
      console.log(response);
      
      const data = response.data || response;
      
      // Transform API data to match the component's expected format
      const transformedPosts = data.map((item) => {
        // Calculate likes and dislikes from likesDislikes array
        const likes = item.likesDislikes?.filter(reaction => reaction.type === 'like').length || 0;
        const dislikes = item.likesDislikes?.filter(reaction => reaction.type === 'dislike').length || 0;
        
        return {
          id: item._id,
          user: {
            name: item.user?.name || 'Anonymous User',
            avatar: (item.user?.name || 'A').charAt(0).toUpperCase(),
            avatarColor: 'orange'
          },
          content: item.comment,
          date: new Date(item.createdAt).toLocaleDateString('en-US'),
          likes: likes,
          dislikes: dislikes
        };
      });
      setPosts(transformedPosts);
    } catch (error) {
      console.error('Error loading community posts:', error);
      // Fallback to mock data if API fails
      setPosts(mockPosts);
    } finally {
      setLoading(false);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    setLoading(true);
    try {
      // Create FormData to send to the API
      const formData = new FormData();
      formData.append('comment', newPost);
      formData.append('userId', user._id);
      
      // Call the API to save the post
      const response = await addCommunityAPI(formData);
      console.log(response.data);
      
      // Transform the API response to match component format
      const newPostData = {
        id: response._id,
        user: {
          name: user?.name || 'Current User',
          avatar: (user?.name || 'U').charAt(0).toUpperCase(),
          avatarColor: 'orange'
        },
        content: response.data.comment,
        date: new Date(response.data.createdAt).toLocaleDateString('en-US'),
        likes: response.data.likes || 0,
        dislikes: response.data.dislikes || 0
      };

      // Add new post to the beginning of the list
      setPosts(prevPosts => [newPostData, ...prevPosts]);
      toast.success(response.message);
      setNewPost('');
    } catch (error) {
      console.error('Error submitting post:', error);
      alert('Failed to post your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      await addCommunityReactAPI(postId, user._id, 'like');
      // Reload posts to get updated like/dislike counts
      await loadPosts();
    } catch (error) {
      console.error('Error liking post:', error);
      alert('Failed to like the post. Please try again.');
    }
  };

  const handleDislike = async (postId) => {
    try {
      await addCommunityReactAPI(postId, user._id, 'dislike');
      // Reload posts to get updated like/dislike counts
      await loadPosts();
    } catch (error) {
      console.error('Error disliking post:', error);
      alert('Failed to dislike the post. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="community-tab">
        <div className="loading-state">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading discussions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="community-tab">
      {/* Header */}
      <div className="community-header">
        <h2>All Discussions</h2>
        <span className="post-count">{posts.length} posts</span>
      </div>

      {/* Posts List */}
      <div className="posts-container">
        {posts.map((post, index) => (
          <div 
            key={post.id} 
            className={`post-card ${index % 2 === 0 ? 'even' : 'odd'}`}
          >
            {/* User Avatar */}
            <div 
              className="user-avatar"
              style={{ backgroundColor: getAvatarColor(post.user.avatarColor) }}
            >
              {post.user.avatar}
        </div>

            {/* Post Content */}
            <div className="post-content">
              {/* User Info */}
              <div className="user-info">
                <span className="user-name">{post.user.name}</span>
                <span className="post-date">• {post.date}</span>
              </div>

              {/* Post Text */}
              <div className="post-text">
                {post.content}
            </div>

              {/* Post Actions */}
              <div className="post-actions">
              <button 
                  className="action-btn like-btn"
                  onClick={() => handleLike(post.id)}
              >
                  <span className="action-icon">❤️</span>
                  <span className="action-count">{post.likes}</span>
              </button>
                <button 
                  className="action-btn dislike-btn"
                  onClick={() => handleDislike(post.id)}
                >
                  <span className="action-icon">👎</span>
                  <span className="action-count">{post.dislikes}</span>
                </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

      {/* New Post Input */}
      <div className="new-post-container">
        <div 
          className="current-user-avatar"
          style={{ backgroundColor: getAvatarColor('orange') }}
        >
          {user?.name?.charAt(0).toUpperCase() || 'R'}
          </div>
        
        <form onSubmit={handlePostSubmit} className="new-post-form">
          <input
            type="text"
            placeholder="Share your thoughts with the community..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="post-input"
          />
          <button type="submit" className="send-btn">
            <span className="send-icon">✈️</span>
          </button>
        </form>

      </div>

      <style jsx>{`
        .community-tab {
          height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          display: flex;
          flex-direction: column;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .community-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: white;
          border-bottom: 1px solid #dee2e6;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
        }

        .community-header h2 {
          color: #2c3e50;
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .post-count {
          color: #6c757d;
          font-size: 0.9rem;
        }

        .posts-container {
          flex: 1;
          overflow-y: auto;
          padding: 0 1rem;
          max-height: calc(100vh - 200px);
        }

        .post-card {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          margin-bottom: 0.5rem;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .post-card.even {
          background: white;
          border: 1px solid #e9ecef;
        }

        .post-card.odd {
          background: #f8f9fa;
          border: 1px solid #e9ecef;
        }

        .post-card:hover {
          background: white;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .post-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .user-name {
          font-weight: 700;
          color: #2c3e50;
        }


        .post-date {
          color: #6c757d;
          font-size: 0.85rem;
        }


        .post-text {
          color: #495057;
          line-height: 1.4;
          margin: 0.5rem 0;
        }

        .post-actions {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.3rem 0.6rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          color: #6c757d;
        }

        .action-btn:hover {
          background: #e9ecef;
          color: #2c3e50;
        }

        .action-icon {
          font-size: 1rem;
        }

        .action-count {
          font-size: 0.85rem;
        }

        .new-post-container {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: white;
          padding: 1rem 2rem;
          border-top: 1px solid #dee2e6;
          box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .current-user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .new-post-form {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          border-radius: 25px;
          padding: 0.5rem 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .post-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 0.5rem;
          font-size: 1rem;
          background: transparent;
        }

        .post-input::placeholder {
          color: #6c757d;
        }

        .send-btn {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: #007bff;
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .send-btn:hover {
          background: #0056b3;
          transform: scale(1.05);
        }

        .send-icon {
          font-size: 1rem;
        }

        .posting-info {
          color: #666;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          color: #6c757d;
        }

        .spinner-border {
          width: 3rem;
          height: 3rem;
          border: 0.3em solid currentColor;
          border-right-color: transparent;
          border-radius: 50%;
          animation: spinner-border 0.75s linear infinite;
          margin-bottom: 1rem;
        }

        @keyframes spinner-border {
          to { transform: rotate(360deg); }
        }

        .visually-hidden {
          position: absolute !important;
          width: 1px !important;
          height: 1px !important;
          padding: 0 !important;
          margin: -1px !important;
          overflow: hidden !important;
          clip: rect(0, 0, 0, 0) !important;
          white-space: nowrap !important;
          border: 0 !important;
        }

        /* Scrollbar Styling */
        .posts-container::-webkit-scrollbar {
          width: 8px;
        }

        .posts-container::-webkit-scrollbar-track {
          background: #f8f9fa;
          border-radius: 4px;
        }

        .posts-container::-webkit-scrollbar-thumb {
          background: #dee2e6;
          border-radius: 4px;
        }

        .posts-container::-webkit-scrollbar-thumb:hover {
          background: #adb5bd;
        }

        @media (max-width: 768px) {
          .community-header {
            padding: 1rem;
          }

          .community-header h2 {
            font-size: 1.5rem;
          }

          .new-post-container {
            padding: 1rem;
            flex-direction: column;
            align-items: stretch;
            gap: 0.5rem;
          }

          .new-post-form {
            width: 100%;
          }

          .posting-info {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default CommunityTab;