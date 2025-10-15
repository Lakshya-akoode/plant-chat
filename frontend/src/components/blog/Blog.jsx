"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getBlogTableData } from "../../api/frontend/blog";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const blogData = await getBlogTableData();
        
        // Process blog data to add backend URL to image paths and generate slugs
        const processedBlogs = blogData.map(blog => {
          // Generate slug if it doesn't exist
          let slug = blog.slug;
          if (!slug && blog.title) {
            slug = blog.title
              .toLowerCase()
              .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
              .replace(/\s+/g, '-') // Replace spaces with hyphens
              .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
              .trim('-'); // Remove leading/trailing hyphens
          }

          if (blog.image && blog.image.startsWith('/images/')) {
            // Image is stored in backend, prepend backend URL and add /public/
            const adminApiUrl = process.env.NEXT_PUBLIC_ADMIN_API_URL;
            
            // Extract base URL by removing /admin/ from the end
            const backendUrl = adminApiUrl ? adminApiUrl.replace('/admin/', '') : 'http://localhost:5000';
            const fullImageUrl = backendUrl + '/public' + blog.image;
            
            return {
              ...blog,
              image: fullImageUrl,
              slug: slug
            };
          }
          return {
            ...blog,
            slug: slug
          };
        });
        
        setBlogs(processedBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);
  return (
    <>
      {/* Page Header Start */}
      <div className="page-header parallaxie" style={{
        backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 100%), url("/img/plant-leaf.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'bottom center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        padding: '120px 0 80px',
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              {/* Page Header Box Start */}
              <div className="page-header-box">
                <h1 className="text-anime-style-2" data-cursor="-opaque" style={{
                  color: '#ffffff',
                  textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                  fontSize: '3.5rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Our blog
                </h1>
                <nav className="wow fadeInUp">
                  <ol className="breadcrumb" style={{ 
                    // backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    padding: '10px 20px',
                    borderRadius: '25px',
                    // backdropFilter: 'blur(10px)'
                  }}>
                    <li className="breadcrumb-item">
                      <Link href="./" style={{ color: '#ffffff', textDecoration: 'none' }}>home</Link>
                    </li>
                    <li
                      className="breadcrumb-item active"
                      aria-current="page"
                      style={{ color: '#e2e8f0' }}
                    >
                      our blog
                    </li>
                  </ol>
                </nav>
              </div>
              {/* Page Header Box End */}
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Page Blog Start */}
      <div className="page-blog" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            {loading ? (
              // Loading state
              <div className="col-lg-12 text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading blogs...</p>
              </div>
            ) : blogs.length === 0 ? (
              // Empty state
              <div className="col-lg-12 text-center py-5">
                <h3>No blogs available</h3>
                <p>Check back later for new content!</p>
              </div>
            ) : (
              // Dynamic blog posts
              blogs.map((blog, index) => (
                <div key={blog._id || index} className="col-lg-4 col-md-6">
                  <div 
                    className="post-item wow fadeInUp"
                    data-wow-delay={`${index * 0.2}s`}
                  >
                     <div className="post-featured-image">
                        <Link href={`/blog-single/${blog.slug || blog._id}`} data-cursor-text="View">
                         <figure className="image-anime">
                           <Image
                             src={blog.image}
                             alt={blog.title || "Blog post"}
                             width={400}
                             height={300}
                             onError={(e) => {
                               e.target.style.display = 'none';
                             }}
                           />
                         </figure>
                       </Link>
                     </div>
                    <div className="post-item-content">
                      <h2>
                         <Link href={`/blog-single/${blog.slug || blog._id}`}>
                          {blog.title || "Untitled Blog Post"}
                        </Link>
                      </h2>
                    </div>
                    <div className="blog-item-btn">
                       <Link href={`/blog-single/${blog.slug || blog._id}`} className="readmore-btn">
                        view details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Pagination */}
            <div className="col-lg-12">
              <div
                className="page-pagination wow fadeInUp"
                data-wow-delay="1.2s"
              >
                <ul className="pagination">
                  <li>
                    <Link href="#">
                      <i className="fa-solid fa-arrow-left-long"></i>
                    </Link>
                  </li>
                  <li className="active">
                    <Link href="#">1</Link>
                  </li>
                  <li>
                    <Link href="#">2</Link>
                  </li>
                  <li>
                    <Link href="#">3</Link>
                  </li>
                  <li>
                    <Link href="#">
                      <i className="fa-solid fa-arrow-right-long"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Page Blog End */}
    </>
  );
}
