import React, { useState, useEffect } from "react";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/Blog/api_blogs`;

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error('Failed to fetch blogs');
        }
        
        const result = await response.json();
        
        if (result.status === 'success' && result.data) {
       
          setBlogs(result.data.slice(0, 3));
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#0d6efd'
      }}>
        Loading blogs...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#dc3545'
      }}>
        Error: {error}
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#666'
      }}>
        No blogs available at the moment.
      </div>
    );
  }

  return (
    <section className="blog-one">
      <style>{`
        .blog-one {
          position: relative;
          display: block;
          margin-bottom: -50px;
          max-width: 1400px;
          margin: 0 auto;
          z-index: 1;
        }

        .section-title {
          margin-bottom: 50px;
        }

        .blog-one__single {
          position: relative;
          display: block;
          padding-left:20px;
          margin-bottom: 30px;
        }

        .blog-one__img-box {
          position: relative;
          display: block;
        }

        .blog-one__img {
          position: relative;
          display: block;
          overflow: hidden;
          border-radius: 12px;
        }

        .blog-one__img img {
          width: 100%;
          max-height: 280px;
          border-radius: 12px;
          object-fit: cover;
        }

        .blog-one__img:before,
        .blog-one__img:after {
          content: '';
          position: absolute;
          width: 50%;
          height: 100%;
          background-color: rgba(0,0,0,0.7);
          opacity: 0;
          transition: all 0.9s ease;
        }

        .blog-one__img:before {
          left: 0;
          bottom: 0;
          transform: translateY(100%);
        }

        .blog-one__img:after {
          right: 0;
          top: 0;
          transform: translateY(-100%);
        }

        .blog-one__single:hover .blog-one__img:before,
        .blog-one__single:hover .blog-one__img:after {
          opacity: 1;
          transform: translateY(0);
        }

        .blog-one__plus {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: rotate(-45deg) scale(0);
          transition: all 0.6s ease;
          z-index: 3;
        }

        .blog-one__single:hover .blog-one__plus {
          transform: rotate(0deg) scale(1);
          transition-delay: 0.7s;
        }

        .blog-one__plus a {
          height: 50px;
          width: 50px;
          line-height: 50px;
          background-color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          color: #0d6efd;
          text-decoration: none;
        }

        .blog-one__plus a:hover {
          color: #fff;
          background-color: #0d6efd;
        }

        .blog-one__date-box {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 5px;
          top: 20px;
          left: 30px;
          z-index: 2;
        }

        .blog-one__date-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background-color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blog-one__date-icon span {
          font-size: 16px;
          color: #000;
        }

        .blog-one__date-text {
          background-color: #fff;
          padding: 2px 10px;
          border-radius: 14px;
        }

        .blog-one__date-text p {
          margin: 0;
          font-size: 14px;
          line-height: 24px;
        }

        .blog-one__content {
          margin-top: 16px;
        }

        .blog-one__meta {
          display: flex;
          align-items: center;
          gap: 30px;
          padding: 0;
          list-style: none;
        }

        .blog-one__meta li {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .blog-one__meta li .icon span {
          font-size: 16px;
          color: #000;
        }

        .blog-one__title {
          font-size: 24px;
          font-weight: 700;
          line-height: 32px;
          margin: 13px 0 30px; 
        }

        .blog-one__title a {
          color: #000;
          text-decoration: none;
        }

        .blog-one__title a:hover {
          color: #0d9488;
        }

        .blog-one__read-more .thm-btn {
          display: inline-block;
          padding: 8px 20px;
          color: #14A2A3;
          background-color: #fff;
          border-radius: 50px;
          text-decoration: none;
        }
        
        .blog-one__read-more .thm-btn span {
          margin-left: 5px;
        }
.blog-one__read-more .thm-btn:hover{
        border:none;
        color:#fff;
}
        .section-title-box {
          text-align: center;
          margin-bottom: 40px;
          position: relative;
          margin-top: 50px;
        }
        .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }

        .section-title-tagline {
          font-size: 18px;
          font-weight: 750;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
          display: inline-block;
          text-transform: uppercase;
          animation: pulseTagline 2s infinite ease-in-out;
        }

        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          line-height: 1.3;
          color: #0C3A42;
          background: rgb(22, 111, 161);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: zoomTitle 2.5s infinite ease-in-out;
        }

        .section-title-underline {
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #00A5A5, #0077FF);
          margin: 14px auto 0;
          border-radius: 10px;
        }

        @keyframes pulseTagline {
          0% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 0.9; }
        }

        @media (max-width: 768px) {
          .section-title-heading {
            font-size: 24px;
          }
          
          .blog-one__title {
            font-size: 18px;
            min-height: auto;
            margin-bottom: 20px;
          }
          
          .blog-one__single { padding-left: 0; padding: 0 10px; }
          .blog-one__img img { max-height: 220px; }
        }
      `}</style>

      <div className="containeracx">
        <div className="section-title-box">
          <h6 className="section-subtitless">LATEST BLOG AND NEWS</h6>
          <h2 className="section-title-heading">
            Where Health Matters Most CareMed <br />
            ClinicVitality
          </h2>
          <div className="section-title-underline"></div>
        </div>

        <div className="row">
          {blogs.map((blog) => (
            <div className="col-xl-4 col-lg-4" key={blog.id}>
              <div className="blog-one__single">
                <div className="blog-one__img-box">
                  <div className="blog-one__img">
                    <img src={blog.blog_image_url} alt={blog.blog_title} />

                    <div className="blog-one__date-box">
                      <div className="blog-one__date-icon">
                        <span className="icon-calender">📅</span>
                      </div>
                      <div className="blog-one__date-text">
                        <p>{blog.blog_date}</p>
                      </div>
                    </div>

                    <div className="blog-one__plus">
                      <a href={`/blogs`}>+</a>
                    </div>
                  </div>
                </div>

                <div className="blog-one__content">
                  <h3 className="blog-one__title">
                    <a href={`/blogs`}>
                      {blog.blog_title}
                    </a>
                  </h3>

                  <div className="blog-one__read-more">
                    <a
                      href={`/blogs`}
                      className="thm-btn"
                    >
                      Read More <span>+</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;