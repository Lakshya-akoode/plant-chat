'use client';

import { useState } from 'react';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Articles');

  // Sample blog data
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Plant-Based Nutrition: A Comprehensive Guide",
      description: "Explore the latest trends and scientific breakthroughs in plant-based nutrition that are revolutionizing how we think about health and wellness.",
      category: "Health & Wellness",
      date: "Mar 15, 2024",
      image: "/img/blog-1.webp",
      featured: true
    },
    {
      id: 2,
      title: "Sustainable Living: How Plants Can Transform Your Home",
      description: "Discover practical ways to incorporate plants into your living space for better air quality, mental health, and overall well-being.",
      category: "Lifestyle",
      date: "Mar 10, 2024",
      image: "/img/blog-2.webp",
      featured: false
    },
    {
      id: 3,
      title: "Plant-Based Recipes for Every Season",
      description: "From spring salads to winter soups, learn how to create delicious, nutritious meals using seasonal plant-based ingredients.",
      category: "Recipes",
      date: "Mar 5, 2024",
      image: "/img/blog-3.webp",
      featured: false
    },
    {
      id: 4,
      title: "The Science Behind Plant Medicine",
      description: "Understanding the therapeutic properties of plants and how they've been used throughout history for healing and wellness.",
      category: "Science",
      date: "Feb 28, 2024",
      image: "/img/blog-4.webp",
      featured: true
    },
    {
      id: 5,
      title: "Gardening Tips for Urban Dwellers",
      description: "Maximize your small space with these innovative gardening techniques perfect for apartment living and urban environments.",
      category: "Gardening",
      date: "Feb 20, 2024",
      image: "/img/blog-5.webp",
      featured: false
    },
    {
      id: 6,
      title: "Plant-Based Protein: Myths and Facts",
      description: "Debunking common misconceptions about plant-based proteins and learning how to meet your nutritional needs naturally.",
      category: "Nutrition",
      date: "Feb 15, 2024",
      image: "/img/blog-6.webp",
      featured: false
    }
  ];

  const categories = [
    { name: 'All Articles', icon: '📄' },
    { name: 'Health & Wellness', icon: '🌱' },
    { name: 'Lifestyle', icon: '🏠' },
    { name: 'Recipes', icon: '🍽️' },
    { name: 'Science', icon: '🔬' },
    { name: 'Gardening', icon: '🌿' },
    { name: 'Nutrition', icon: '🥗' }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All Articles' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="blog-section" style={{ 
      background: 'white',
      padding: '0',
      minHeight: '100vh'
    }}>
      {/* Hero Section with Green Background */}
      <div style={{
        // background: 'linear-gradient(135deg,rgba(10, 168, 47, 0.96) 100%, #20c997 0%)',
        background: 'linear-gradient(135deg, rgba(34, 139, 34, 0.9) 0%, rgba(0, 100, 0, 0.8) 100%), url("/img/plant-leaf-forest.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '120px 0 80px',
        position: 'relative'
        // padding: '80px 0',
        // color: 'white'
      }}>
        <div className="container">
          <div className="text-center">
            <h1 style={{
              fontSize: 'clamp(2.5rem, 8vw, 4rem)',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '20px',
              letterSpacing: '-0.02em',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              Insight and Updates
            </h1>
            <p style={{
              fontSize: 'clamp(1rem, 4vw, 1.2rem)',
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6',
              textShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}>
              A collection of hand-picked articles for plant enthusiasts, by plant enthusiasts. 
              Deep dives, insights, and honest advice to navigate the plant-based lifestyle.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container" style={{ padding: '80px 0' }}>

        {/* All Articles Section */}
        <div>
          <div className="row">
            <div className="col-lg-8">
              <h2 style={{
                fontSize: 'clamp(1.8rem, 6vw, 2.5rem)',
                fontWeight: 'bold',
                color: '#333',
                marginBottom: '15px'
              }}>
                All Articles
              </h2>
              <p style={{
                fontSize: '1.1rem',
                color: '#666',
                marginBottom: '40px',
                lineHeight: '1.6'
              }}>
                Find articles that will help you build a healthier, more sustainable lifestyle. 
                Simplify your journey with our comprehensive and carefully curated content.
              </p>

              {/* Search and Filter */}
              <div className="row mb-4">
                <div className="col-md-8 mb-3">
                  <div style={{ position: 'relative' }}>
                    <input
                      type="text"
                      placeholder="🔍 Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 20px',
                        border: '2px solid #e9ecef',
                        borderRadius: '25px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.3s ease'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#28a745'}
                      onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        onClick={() => setActiveCategory(category.name)}
                        style={{
                          backgroundColor: activeCategory === category.name ? '#28a745' : '#f8f9fa',
                          color: activeCategory === category.name ? 'white' : '#333',
                          border: 'none',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                        onMouseOver={(e) => {
                          if (activeCategory !== category.name) {
                            e.target.style.backgroundColor = '#e9ecef';
                          }
                        }}
                        onMouseOut={(e) => {
                          if (activeCategory !== category.name) {
                            e.target.style.backgroundColor = '#f8f9fa';
                          }
                        }}
                      >
                        <span>{category.icon}</span>
                        <span>{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Articles Grid */}
              <div className="row">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="col-lg-6 mb-4">
                    <div style={{
                      backgroundColor: 'white',
                      borderRadius: '15px',
                      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                      overflow: 'hidden',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      height: '100%'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
                    }}>
                      {/* Article Image */}
                      <div style={{
                        height: '200px',
                        backgroundImage: `url(${post.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative'
                      }}>
                        {post.featured && (
                          <div style={{
                            position: 'absolute',
                            top: '15px',
                            left: '15px',
                            backgroundColor: '#ffc107',
                            color: '#333',
                            padding: '5px 12px',
                            borderRadius: '15px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                          }}>
                            ⭐ Featured
                          </div>
                        )}
                      </div>

                      {/* Article Content */}
                      <div style={{ padding: '25px' }}>
                        {/* Category and Date */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          marginBottom: '15px',
                          fontSize: '0.9rem'
                        }}>
                          <span style={{
                            backgroundColor: '#e9ecef',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            color: '#666'
                          }}>
                            {post.category}
                          </span>
                          <span style={{ color: '#999' }}>•</span>
                          <span style={{ color: '#999' }}>{post.date}</span>
                        </div>

                        {/* Title */}
                        <h3 style={{
                          fontSize: '1.3rem',
                          fontWeight: 'bold',
                          color: '#333',
                          marginBottom: '12px',
                          lineHeight: '1.4'
                        }}>
                          {post.title}
                        </h3>

                        {/* Description */}
                        <p style={{
                          color: '#666',
                          lineHeight: '1.6',
                          marginBottom: '20px',
                          fontSize: '0.95rem'
                        }}>
                          {post.description}
                        </p>

                        {/* Learn More Link */}
                        <a
                          href={`/blog/${post.id}`}
                          style={{
                            color: '#28a745',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            transition: 'color 0.3s ease'
                          }}
                          onMouseOver={(e) => e.target.style.color = '#218838'}
                          onMouseOut={(e) => e.target.style.color = '#28a745'}
                        >
                          Learn More →
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View More Button */}
              <div className="text-center mt-4">
                <button style={{
                  backgroundColor: '#f8f9fa',
                  color: '#333',
                  border: '2px solid #e9ecef',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#e9ecef';
                  e.target.style.borderColor = '#dee2e6';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#f8f9fa';
                  e.target.style.borderColor = '#e9ecef';
                }}>
                  View More
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div style={{ paddingLeft: '30px' }}>
                {/* Newsletter CTA */}
                <div style={{
                  backgroundColor: '#f8f9fa',
                  padding: '30px',
                  borderRadius: '15px',
                  marginBottom: '30px'
                }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: '15px'
                  }}>
                    Stay Updated
                  </h3>
                  <p style={{
                    color: '#666',
                    marginBottom: '20px',
                    lineHeight: '1.6'
                  }}>
                    Get the latest plant-based insights and updates delivered to your inbox.
                  </p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={{
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      flex: 1
                    }}>
                      Subscribe
                    </button>
                    <button style={{
                      backgroundColor: 'transparent',
                      color: '#333',
                      border: '2px solid #e9ecef',
                      padding: '10px 20px',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      flex: 1
                    }}>
                      Contact Us
                    </button>
                  </div>
                </div>

                {/* Recent Posts */}
                <div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: '20px'
                  }}>
                    Recent Posts
                  </h4>
                  {blogPosts.slice(0, 3).map((post) => (
                    <div key={post.id} style={{
                      display: 'flex',
                      gap: '15px',
                      marginBottom: '20px',
                      paddingBottom: '20px',
                      borderBottom: '1px solid #f0f0f0'
                    }}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        backgroundImage: `url(${post.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        borderRadius: '8px',
                        flexShrink: 0
                      }}></div>
                      <div style={{ flex: 1 }}>
                        <h5 style={{
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#333',
                          marginBottom: '5px',
                          lineHeight: '1.3'
                        }}>
                          {post.title}
                        </h5>
                        <p style={{
                          fontSize: '0.8rem',
                          color: '#999',
                          margin: 0
                        }}>
                          {post.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
