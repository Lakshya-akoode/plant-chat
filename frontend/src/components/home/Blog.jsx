'use client';

export default function Blog() {
  return (
    <section className="our-blog white-bg">
      <div className="container">
        <div className="row section-row align-items-center">
          <div className="col-lg-6">
            {/* Section Title Start */}
            <div className="section-title">
              <h3 className="wow fadeInUp">Latest blog</h3>
              <h2 className="text-anime-style-2" data-cursor="-opaque">PC News<span> Insights, Stories & Research</span></h2>
            </div>
            {/* Section Title End */}
          </div>
    
          <div className="col-lg-6">
            {/* Section Title Content Start */}
            <div className="section-btn wow fadeInUp" data-wow-delay="0.2s">
              <a href="blog.html" className="btn-default">View all news</a>
            </div>
            {/* Section Title Content End */}
          </div>
        </div>
        
        <div className="row">
          <div className="col-lg-4 col-md-6">
            {/* Post Item Start */}
            <div className="post-item wow fadeInUp">
              {/* Post Featured Image Start*/}
              <div className="post-featured-image">
                <a href="javascript:void(0)">
                  <figure className="image-anime">
                    <img src="/img/post-1.webp" alt="image" className="img-fluid" />
                  </figure>
                </a>
              </div>
              {/* Post Featured Image End */}

              {/* Post Item Body Start */}
              <div className="post-item-body">
                {/* Post Item Content Start */}
                <div className="post-item-content">
                  <h2 className="mb-2"><a href="javascript:void(0)">The Future of Plant-Based Wellness</a></h2>
                  <p className="card-text">Exploring how AI and community-driven data are transforming holistic health.</p>
                </div>
                {/* Post Item Content End */}

                {/* Post Item Readmore Button Start*/}
                <div className="post-item-btn">
                  <a href="javascript:void(0)" className="readmore-btn">read more</a>
                </div>
                {/* Post Item Readmore Button End*/}
              </div>
              {/* Post Item Body End */}
            </div>
            {/* Post Item End */}
          </div>

          <div className="col-lg-4 col-md-6">
            {/* Post Item Start */}
            <div className="post-item wow fadeInUp" data-wow-delay="0.2s">
               {/* Post Featured Image Start*/}
               <div className="post-featured-image">
                  <a href="blog-single.html" data-cursor-text="View">
                    <figure className="image-anime">
                      <img src="/img/post-2.webp" alt="image" className="img-fluid" />
                    </figure>
                  </a>
                </div>
                {/* Post Featured Image End */}

                {/* Post Item Body Start */}
                <div className="post-item-body">
                  {/* Post Item Content Start */}
                  <div className="post-item-content">
                    <h2 className="mb-2"><a href="blog-single.html">Survey Insights: What We're Learning</a></h2>
                    <p className="card-text">Discover the latest findings from Plant Chat® user surveys.</p>
                  </div>
                  {/* Post Item Content End */}

                  {/* Post Item Readmore Button Start*/}
                  <div className="post-item-btn">
                    <a href="blog-single.html" className="readmore-btn">read more</a>
                  </div>
                  {/* Post Item Readmore Button End*/}
                </div>
                {/* Post Item Body End */}
            </div>
            {/* Post Item End */}
          </div>

          <div className="col-lg-4 col-md-6">
            {/* Post Item Start */}
            <div className="post-item wow fadeInUp" data-wow-delay="0.4s">
              {/* Post Featured Image Start*/}
              <div className="post-featured-image">
                <a href="blog-single.html" data-cursor-text="View">
                  <figure className="image-anime">
                    <img src="/img/post-3.webp" alt="image" className="img-fluid" />
                  </figure>
                </a>
              </div>
              {/* Post Featured Image End */}

              {/* Post Item Body Start */}
              <div className="post-item-body">
                {/* Post Item Content Start */}
                <div className="post-item-content">
                  <h2 className="mb-2"><a href="blog-single.html">Herbal Knowledge Meets Technology</a></h2>
                  <p className="card-text">How traditional wisdom and modern AI intersect for better wellness.</p>
                </div>
                {/* Post Item Content End */}

                {/* Post Item Readmore Button Start*/}
                <div className="post-item-btn">
                  <a href="blog-single.html" className="readmore-btn">read more</a>
                </div>
                {/* Post Item Readmore Button End*/}
              </div>
              {/* Post Item Body End */}
            </div>
            {/* Post Item End */}
          </div>
        </div>
      </div>
    </section>
  );
}
