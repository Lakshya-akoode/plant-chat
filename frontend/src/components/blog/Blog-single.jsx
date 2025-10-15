"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { getBlogBySlug } from "../../api/frontend/blog";

const BlogSingle = () => {
  const params = useParams();
  const slug = params?.slug;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!slug) return;
      
      try {
        setLoading(true);
        
        // Check if the slug looks like a MongoDB ObjectId (24 hex characters)
        const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug);
        
        if (isObjectId) {
          // If it's an ObjectId, fetch by ID
          try {
            const { getBlogById } = await import("../../api/frontend/blog");
            const data = await getBlogById(slug);
            setBlog(data.data);
          } catch (idError) {
            console.error("Error fetching blog by ID:", idError);
            setBlog(null);
          }
        } else {
          // If it's a slug, fetch by slug
          try {
            const data = await getBlogBySlug(slug);
            setBlog(data.data);
          } catch (slugError) {
            console.error("Error fetching blog by slug:", slugError);
            setBlog(null);
          }
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading blog post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h1>Blog Post Not Found</h1>
            <p>The blog post you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      {/* Page Header Start */}
      <div className="page-header parallaxie">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              {/* Page Header Box Start */}
              <div className="page-header-box">
                <h1 className="text-anime-style-2" data-cursor="-opaque">
                  {blog.title || "Blog Post"}
                </h1>
                <div className="post-single-meta wow fadeInUp">
                  <ol className="breadcrumb">
                    <li>
                      <i className="fa-regular fa-user"></i> Admin
                    </li>
                    <li>
                      <i className="fa-regular fa-clock"></i> {blog.date ? new Date(blog.date).toLocaleDateString('en-GB') : 'Recent'}
                    </li>
                  </ol>
                </div>
              </div>
              {/* Page Header Box End */}
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Page Single Post Start */}
      <div className="page-single-post">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              {/* Post Featured Image Start */}
              <div className="post-image">
                <figure className="image-anime reveal">
                  {blog.image && blog.image.startsWith('http') ? (
                    <img 
                      src={blog.image} 
                      alt={blog.title || "Blog post"} 
                      style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                    />
                  ) : (
                    <Image
                      src={blog.image || "/img/plant-science.webp"}
                      alt={blog.title || "Blog post"}
                      width={800}
                      height={400}
                      style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                    />
                  )}
                </figure>
              </div>
              {/* Post Featured Image End */}

              {/* Post Single Content Start */}
              <div className="post-content">
                {/* Post Entry Start */}
                <div className="post-entry">
                  {blog.description ? (
                    <div 
                      className="wow fadeInUp"
                      dangerouslySetInnerHTML={{ __html: blog.description }}
                    />
                  ) : (
                    <p className="wow fadeInUp">
                      No content available for this blog post.
                    </p>
                  )}
                </div>
                {/* Post Entry End */}

                {/* Post Tag Links Start */}
                <div className="post-tag-links">
                  <div className="row align-items-center">
                    <div className="col-lg-8">
                      {/* Post Tags Start */}
                      <div
                        className="post-tags wow fadeInUp"
                        data-wow-delay="0.5s"
                      >
                        <span className="tag-links">
                          Tags:
                          <a href="#">mindfulness</a>
                          <a href="#">balance</a>
                          <a href="#">strength</a>
                        </span>
                      </div>
                      {/* Post Tags End */}
                    </div>

                    <div className="col-lg-4">
                      {/* Post Social Links Start */}
                      <div
                        className="post-social-sharing wow fadeInUp"
                        data-wow-delay="0.5s"
                      >
                        <ul>
                          <li>
                            <a href="#">
                              <i className="fa-brands fa-facebook-f"></i>
                            </a>
                          </li>
                          <li>
                            <a href="#">
                              <i className="fa-brands fa-linkedin-in"></i>
                            </a>
                          </li>
                          <li>
                            <a href="#">
                              <i className="fa-brands fa-instagram"></i>
                            </a>
                          </li>
                          <li>
                            <a href="#">
                              <i className="fa-brands fa-x-twitter"></i>
                            </a>
                          </li>
                        </ul>
                      </div>
                      {/* Post Social Links End */}
                    </div>
                  </div>
                </div>
                {/* Post Tag Links End */}
              </div>
              {/* Post Single Content End */}
            </div>
          </div>
        </div>
      </div>
      {/* Page Single Post End */}
    </>
  );
};

export default BlogSingle;
