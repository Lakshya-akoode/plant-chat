"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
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
            {/* Post 1 */}
            <div className="col-lg-4 col-md-6">
              <div className="post-item wow fadeInUp">
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/plant-science.webp"
                        alt="Chakra Balancing"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      Chakra Balancing Through Yoga and Meditation
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

            {/* Post 2 */}
            <div className="col-lg-4 col-md-6">
              <div
                className="post-item wow fadeInUp"
                data-wow-delay="0.2s"
              >
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/empowering-balance.webp"
                        alt="Mindfulness Practices"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      The Science Behind Mindfulness Practices
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

            {/* Post 3 */}
            <div className="col-lg-4 col-md-6">
              <div
                className="post-item wow fadeInUp"
                data-wow-delay="0.4s"
              >
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/about-us.webp"
                        alt="Meditation Space"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      Creating a Peaceful Meditation Space at Home
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

            {/* Post 4 */}
            <div className="col-lg-4 col-md-6">
              <div
                className="post-item wow fadeInUp"
                data-wow-delay="0.6s"
              >
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/what-we-benefit-image.webp"
                        alt="Meditation & Yoga Practice"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      How Meditation Can Transform Your Yoga Practice
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

            {/* Post 5 */}
            <div className="col-lg-4 col-md-6">
              <div
                className="post-item wow fadeInUp"
                data-wow-delay="0.8s"
              >
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/plant-science.webp"
                        alt="Yoga and Meditation Mental Health"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      5 Ways Yoga and Meditation Boost Mental Health
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

            {/* Post 6 */}
            <div className="col-lg-4 col-md-6">
              <div
                className="post-item wow fadeInUp"
                data-wow-delay="1s"
              >
                <div className="post-featured-image">
                   <Link href="/blog-single" data-cursor-text="View">
                    <figure className="image-anime">
                      <Image
                        src="/img/empowering-balance.webp"
                        alt="Integrate Meditation"
                        width={400}
                        height={300}
                      />
                    </figure>
                  </Link>
                </div>
                <div className="post-item-content">
                  <h2>
                     <Link href="/blog-single">
                      How to Integrate Meditation into Your Yoga Routine
                    </Link>
                  </h2>
                </div>
                 <div className="blog-item-btn">
                   <Link href="/blog-single" className="readmore-btn">
                     view details
                   </Link>
                 </div>
              </div>
            </div>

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
