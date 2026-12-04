import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/blog.jpg";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Blog/api_blogs`;

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        if(res.data.status === "success"){
          setBlogs(res.data.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const handleReadMore = (blog) => {
    setSelectedBlog(blog);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedBlog(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header />
 
      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            display: block;
            overflow: hidden;
            z-index: 1;
            height: 440px;
          }
          .page-header__bg {
            position: absolute;
            top: 100px;
            left: 0;
            right: 0;
            bottom: 0;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            z-index: -1;
          }

          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            background: linear-gradient(90deg,  #064972 ,  #064972 ,  #064972 );
            color: #ffffffff;  
            padding-left: 20px;
            padding-right: 20px;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
            color: #ffffff;
          }

          .thm-breadcrumb {
            padding: 0;
            margin: 0;
            list-style: none;
          }

          .thm-breadcrumb li {
            display: inline-block;
            font-size: 18px;
            font-weight: 600;
            color: #ffffff;
          }

          .thm-breadcrumb li a {
            font-weight: 600;
            color: #ffffff;
            text-decoration: none;
          }
        `}</style>
 
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>{selectedBlog ? selectedBlog.title : 'Blogs'}</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home / {selectedBlog ? 'Blog Details' : 'Blogs'}</a>
            </li>
          </ul>
        </div>
      </section>

      <style>{`
        .blog-section {
          max-width: 1400px;
          margin: 0 auto;
          padding: 60px 20px;
          font-family: 'Inter', sans-serif;
          min-height: 500px;
        }
.blog-list-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
        .blog-section h2 {
          font-size: 42px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 50px;
          background: linear-gradient(90deg, #14A2A3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .blog-card {
          border: 2px solid #14A2A3;
          border-radius: 15px;
          padding: 0;
          margin-bottom: 35px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
          background: #fff;
          opacity: 0;
          transform: translateY(30px);
        }

        .blog-card.show {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.6s ease-out;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.15);
        }

        .blog-img {
          width: 100%;
          height: 260px;
          object-fit: cover;
        }

        .blog-content {
          padding: 25px;
        }

        .blog-date {
          font-size: 16px;
          font-weight: 600;
          color: #14A2A3;
          margin-bottom: 10px;
          display: contents;
        }

        .blog-category {
          font-size: 14px;
          font-weight: 600;
          color: #666;
          background: #f0f0f0;
          padding: 5px 15px;
          border-radius: 0px;
          display: inline-block;
          margin-bottom: 15px;
          float: right;
        }

        .blog-title {
          font-size: 22px;
          font-weight: 700;
          color: #111;
          margin-bottom: 15px;
          margin-top: 15px;
          line-height: 1.4;
        }

        .blog-desc {
          font-size: 16px;
          color: #333;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .read-more-btn, .back-btn {
          padding: 12px 30px;
          background: #14A2A3;
          color: #fff;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          border: none;
          text-decoration: none;
          display: inline-block;
          transition: 0.3s;
          font-size: 16px;
        }

        .read-more-btn:hover, .back-btn:hover {
          background: #0e7f80;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(20, 162, 163, 0.3);
        }

        .back-btn {
          background: #064972;
          margin-bottom: 30px;
        }

        .back-btn:hover {
          background: #053a56;
        }

        .loading {
          text-align: center;
          padding: 60px;
          font-size: 20px;
          color: #14A2A3;
        }

        .no-blogs {
          text-align: center;
          padding: 60px;
          font-size: 18px;
          color: #999;
        }

        /* Blog Detail Styles */
        .blog-detail {
          max-width: 1200px;
          margin: 0 auto;
          background: #fff;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 30px rgba(0,0,0,0.1);
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .blog-detail-img {
          width: 100%;
          height: 450px;
          object-fit: cover;
          display: block;
        }

        .blog-detail-content {
          padding: 50px;
        }

        @media (max-width: 992px) {
          .blog-list-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .blog-list-grid {
            grid-template-columns: 1fr;
          }
          .blog-detail-content {
            padding: 30px 20px;
          }
          .page-header { height: 260px !important; }
          .page-header__bg { top: 70px !important; }
          .page-header__bottom { flex-direction: column !important; text-align: center; gap: 8px; padding: 15px 10px; }
          .page-header__bottom h3 { font-size: 24px; }
          .thm-breadcrumb li a { font-size: 14px; }
          .blog-section { padding: 40px 15px; }
        }

        .blog-detail-title {
          font-size: 38px;
          font-weight: 800;
          color: #111;
          line-height: 1.3;
          margin-bottom: 25px;
        }

        @media (max-width: 768px) {
          .blog-detail-title {
            font-size: 28px;
          }
        }

        .blog-detail-meta {
          display: flex;
          gap: 25px;
          margin-bottom: 35px;
          flex-wrap: wrap;
          padding-bottom: 25px;
          border-bottom: 2px solid #f0f0f0;
        }

        .blog-detail-meta .blog-date,
        .blog-detail-meta .blog-category {
          font-size: 16px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .blog-detail-description {
          font-size: 18px;
          line-height: 1.8;
          color: #444;
          text-align: justify;
        }

        .blog-detail-description p {
          margin-bottom: 20px;
        }

        .blog-detail-description h1,
        .blog-detail-description h2,
        .blog-detail-description h3,
        .blog-detail-description h4 {
          margin-top: 30px;
          margin-bottom: 15px;
          color: #111;
          font-weight: 700;
        }

        .blog-detail-description ul,
        .blog-detail-description ol {
          margin: 2px 0;
          padding-left: 30px;
        }

        .blog-detail-description li {
          margin-bottom: 1px;
        }

        .blog-detail-description img {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
          margin: 5px 0;
        }

        .blog-detail-description a {
          color: #14A2A3;
          text-decoration: underline;
        }

        .blog-detail-description a:hover {
          color: #0e7f80;
        }

        .blog-detail-description blockquote {
          border-left: 4px solid #14A2A3;
          padding-left: 20px;
          margin: 5px 0;
          font-style: italic;
          color: #555;
        }

        .blog-detail-description code {
          background: #f5f5f5;
          padding: 2px 6px;
          border-radius: 4px;
          font-family: 'Courier New', monospace;
        }

        .blog-detail-description pre {
          background: #f5f5f5;
          padding: 15px;
          border-radius: 8px;
          overflow-x: auto;
          margin: 20px 0;
        }
      `}</style>

      <section className="blog-section">
        {loading ? (
          <div className="loading">
            <div>Loading blogs...</div>
          </div>
        ) : selectedBlog ? (
          
          <div>
            <button className="back-btn" onClick={handleBackToList}>
              ← Back to All Blogs
            </button>
            
            <div className="blog-detail">
              <img 
                src={selectedBlog.blog_image_url} 
                className="blog-detail-img" 
                alt={selectedBlog.blog_title} 
              />
              <div className="blog-detail-content">
                <h1 className="blog-detail-title">{selectedBlog.blog_title}</h1>
                
                <div className="blog-detail-meta">
                  <div className="blog-date">
                    <span>📅</span>
                    <span>{selectedBlog.blog_date}</span>
                  </div>
                  <div className="blog-category">
                    <span>📂</span>
                    <span>{selectedBlog.blog_category}</span>
                  </div>
                </div>

                <div 
                  className="blog-detail-description"
                  dangerouslySetInnerHTML={{ __html: selectedBlog.blog_description }}
                />
              </div>
            </div>
          </div>
        ) : (
   
          <>
            <h2>Latest Blogs & Health Articles</h2>
            
            {blogs.length > 0 ? (
       <div className="blog-list-grid">
  {blogs.map((blog) => (
    <div
      key={blog.id}
      className="blog-card"
      ref={el => {
        if (el) {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                el.classList.add("show");
                observer.unobserve(el);
              }
            },
            { threshold: 0.1 }
          );
          observer.observe(el);
        }
      }}
    >
      <img
        src={blog.blog_image_url}
        className="blog-img"
        alt={blog.blog_title}
      />

      <div className="blog-content">
        <div className="blog-date">{blog.blog_date}</div>
        <div className="blog-category">{blog.blog_category}</div>
        <div className="blog-title">{blog.blog_title}</div>

        <button
          className="read-more-btn"
          onClick={() => handleReadMore(blog)}
        >
          Read More →
        </button>
      </div>
    </div>
  ))}
</div>

            ) : (
              <div className="no-blogs">No blogs found</div>
            )}
          </>
        )}
      </section>

      <Footer />
    </>
  );
};

export default Blogs;