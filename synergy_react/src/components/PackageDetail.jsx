import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/health-checkup.jpg";
import { Link } from "react-router-dom";

const API_URL =
`${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Helthpackage/api_health_package_detail_by_id`;

const PackageDetail = () => {
  const { id } = useParams();

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => {
          if (res.data.status === "success") {
            setPackageData(res.data.data);
          } else {
            setError("Package not found");
          }
        })
        .catch(() => {
          setError("Failed to load package details");
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <div style={{ 
          padding: "100px 20px", 
          textAlign: "center",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div>
            <div className="spinner"></div>
            <p style={{ marginTop: "20px", fontSize: "18px", color: "#666" }}>
              Loading package details...
            </p>
          </div>
        </div>
        <Footer />
        <style>{`
          .spinner {
            border: 4px solid #f3f3f3;
            border-top: 4px solid #00a6b7;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            animation: spin 1s linear infinite;
            margin: 0 auto;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </>
    );
  }

  if (error || !packageData) {
    return (
      <>
        <Header />
        <div style={{ 
          padding: "100px 20px", 
          textAlign: "center",
          minHeight: "60vh"
        }}>
          <h2 style={{ color: "#d32f2f", fontSize: "32px" }}>
            {error || "Package not found"}
          </h2>
          <a 
            href="/helthplan" 
            style={{
              display: "inline-block",
              marginTop: "20px",
              padding: "12px 30px",
              background: "#00a6b7",
              color: "white",
              textDecoration: "none",
              borderRadius: "6px"
            }}
          >
            View All Packages
          </a>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: #f3f7fc;
        }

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
          background: linear-gradient(90deg, #064972, #064972, #064972);
          color: #ffffff;
          padding-left: 20px;
          padding-right: 20px;
        }

        .page-header__bottom h3 {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
        }

        .thm-breadcrumb {
          padding: 0;
          margin: 0;
          list-style: none;
        }

        .thm-breadcrumb li a {
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
        }

        .package-detail-section {
          padding: 60px 0;
          background: #f5f7fb;
        }

        .containeraxsq {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 25px;
        }

        .package-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 40px;
          align-items: start;
        }

        .package-details-card {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 18px rgba(0,0,0,0.15);
          border-top: 4px solid #00a6b7;
        }

        .package-details-card h3 {
          font-size: 24px;
          font-weight: 700;
          color: #005b89;
          margin-bottom: 0px;
        }
.package-description-html p{ display:none; }
     .package-description-html {
  margin-top: 20px;
  color: #333;
  font-size: 16px;
  line-height: 1.8;
}

 
.package-description-html h1,
.package-description-html h2,
.package-description-html h3,
.package-description-html h4,
.package-description-html p {
  column-span: all;
  break-inside: avoid;
}

 
.package-description-html ul,
.package-description-html ol {
  column-count: 2;
  column-gap: 40px;
  padding-left: 0;
  margin-top: 15px;
}

 
@media (max-width: 768px) {
  .package-description-html ul,
  .package-description-html ol {
    column-count: 1;
  }
}

        .package-description-html p {
          margin-bottom: 12px;
          line-height: 1.8;
        }

        .package-description-html ul,
        .package-description-html ol {
          margin: 15px 0;
          padding-left: 25px;
        }

        .package-description-html li {
          margin-bottom: 8px;
          line-height: 1.6;
          color: #333;
        }

        .package-description-html strong {
          color: #005b89;
          font-weight: 600;
        }

        .package-description-html h1,
        .package-description-html h2,
        .package-description-html h3,
        .package-description-html h4 {
          color: #005b89;
          margin-top: 20px;
          margin-bottom: 12px;
        }

        .cta-button {
          margin-top: 0px;
          display: inline-block;
          background: #00a6b7;
          color: #fff;
          padding: 14px 32px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 6px;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(0,166,183,0.4);
          transition: all 0.3s ease;
        }

        .cta-button:hover {
          background: #000000ff;
          color: #00a6b7;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,166,183,0.5);
        }

        .package-image-card {
          position: relative;
          background: rgba(255,255,255,0.85);
          padding: 20px;
          border-radius: 20px;
          backdrop-filter: blur(6px);
          border: 2px solid rgba(0,166,183,0.3);
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
          transition: 0.3s;
        }
        
        .package-image-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.18);
        }

        .price-badge {
          position: absolute;
          top: -15px;
          right: -15px;
          background: linear-gradient(135deg, #ff4d4d, #d80f2a);
          color: #fff;
          padding: 14px 26px;
          font-size: 24px;
          font-weight: 800;
          border-radius: 50px 50px 50px 0;
          transform: rotate(-10deg);
          box-shadow: 0 10px 22px rgba(216,15,42,0.5);
          border: 3px solid #fff;
          z-index: 2;
        }

        .package-image {
          width: 100%;
          border-radius: 12px;
          display: block;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        @media (max-width: 992px) {
          .package-content {
            grid-template-columns: 1fr;
          }

          .package-image-card {
            max-width: 500px;
            margin: 0 auto;
          }
        }

        @media (max-width: 768px) {
          .page-header__bottom h3 {
            font-size: 24px;
          }

          .package-description-html {
            font-size: 15px;
          }
        }
      `}</style>
 
      <section className="page-header mt-5">
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        />
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>{packageData.title}</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / <a href="/helthplan">Health Packages</a> / {packageData.title}
            </li>
          </ul>
        </div>
      </section>
 
      <section className="package-detail-section">
        <div className="containeraxsq">
          <div className="package-content">
        
            <div className="package-details-card">
              <h3>{packageData.title} Details</h3>

              <div 
                className="package-description-html"
                dangerouslySetInnerHTML={{ __html: packageData.description }}
              />

              <Link
                to={`/book-health-checkup/${encodeURIComponent(packageData.title)}`}
                className="cta-button"
              >
                <i className="fa fa-calendar-check"></i> Book A Health Checkup
              </Link>                 
            </div>
 
            <div className="package-image-card">
              <div className="price-badge">
                ₹ {packageData.price}/-
              </div>
              <img
                src={packageData.image_url}
                alt={packageData.title}
                className="package-image"
                onError={(e) => {
                  e.target.src = "/assets/images/default-package.jpg";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PackageDetail;