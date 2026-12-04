import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HealthCheckup() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const formatPrice = (price) => {
    if (!price) return "";
    return Number(price).toLocaleString("en-IN");
  };

  const handlePlanClick = (id) => {
    navigate(`/health-package/${id}`);
  };

  useEffect(() => {
    const fetchHealthPackages = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${import.meta.env.VITE_SITE_URL}/admin_panel/Helthpackage/api_health_packages`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch health packages');
        }
        
        const result = await response.json();
        
        if (result.status === 'success' && result.data) {
          const formattedPlans = result.data.map(item => ({
            id: item.id,
            img: item.image_url,
            title: item.title,
            description: item.description,
            price: item.price,
            gradient: generateGradient(item.id)
          }));
          setPlans(formattedPlans);
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching health packages:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchHealthPackages();
  }, []);

  const generateGradient = (id) => {
    const gradients = [
      "linear-gradient(135deg, #250d9e, #37326f)",
      "linear-gradient(135deg, #827d9a, #615c9a)",
      "linear-gradient(135deg, #70CB89, #4AAE63)",
      "linear-gradient(135deg, #DA8F98, #B76A6D)",
      "linear-gradient(135deg, #E7D791, #CFC367)",
      "linear-gradient(135deg, #FEB0DF, #FC83C1)",
      "linear-gradient(135deg, #044DA2, #00BFFF)"
    ];
    return gradients[id % gradients.length];
  };

  const infinitePlans = plans.length > 0 ? [...plans, ...plans] : [];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(4);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (plans.length === 0) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex, plans]);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);

    if (currentIndex >= plans.length) {
      setTimeout(() => {
        setCurrentIndex(0);
      }, 500);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#044DA2'
      }}>
        Loading health packages...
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

  if (plans.length === 0) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        fontSize: '18px',
        color: '#666'
      }}>
        No health packages available at the moment.
      </div>
    );
  }

  return (
    <>
      <style>{`
        .package-description-html {
          margin-top: 12px;
          color: #222;
          font-size: 14px;
          line-height: 1.6;
          text-align: center;
          max-height: 60px;
          max-width:250px;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }

        .package-description-html ul {
          display: none;
        }

        #feature {
          padding: 50px 20px;
          max-width: 1400px;
          margin: 0 auto;
          background-color: #ffffff;
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 40px;
        }

        .section-subtitless {
          color: #0d6efd;
            font-size: 26px;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
          margin-left: auto;
          display: inline-block;
        }

        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          color: #333;
          margin-bottom: 15px;
        }

        .section-title-underline {
          width: 80px;
          height: 4px;
          background: linear-gradient(135deg, #044DA2, #00BFFF);
          margin: 0 auto;
          border-radius: 2px;
        }

        .slider-container {
          position: relative;
          overflow: hidden;
          padding: 20px 60px;
        }

        .slider-wrapper {
          display: flex;
          transition: transform 0.5s ease-in-out;
          gap: var(--slider-gap, 30px);
        }

        .fe-box {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(172, 121, 121, 0.08);
          text-align: center;
          padding: 25px 20px;
          width: calc((100% - (var(--slider-gap, 30px) * (var(--items-per-view, 4) - 1))) / var(--items-per-view, 4));
          min-width: calc((100% - (var(--slider-gap, 30px) * (var(--items-per-view, 4) - 1))) / var(--items-per-view, 4));
          transition: all 0.3s ease-in-out;
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .fe-box::before {
          content: "";
          position: absolute;
          top: -100%;
          left: -100%;
          width: 300%;
          height: 300%;
          background: linear-gradient(135deg, #044DA2 0%, #00BFFF 100%);
          opacity: 0.05;
          z-index: 0;
          transition: 0.5s;
          transform: rotate(25deg);
        }

        .fe-box:hover::before {
          top: 100px;
          left: 0;
          opacity: 0.15;
        }

        .fe-box:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 32px rgba(172, 121, 121, 0.15);
        }

        .fe-box img {
          height: 150px;
          width: 150px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 15px;
          transition: transform 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          z-index: 1;
          position: relative;
        }

        .fe-box:hover img {
          transform: scale(1.1) rotate(5deg);
        }

        .fe-box h6 {
          display: inline-block;
          padding: 8px 20px;
          border-radius: 30px;
          color: #fff;
          font-weight: 700;
          font-size: 15px;
          margin-top: 10px;
          letter-spacing: 0.8px;
          transition: all 0.3s ease;
          z-index: 1;
          position: relative;
        }

        .fe-box .price {
          color: #044DA2;
          font-size: 20px;
          font-weight: 700;
          margin-top: 12px;
        }

        @media (max-width: 1024px) {
          .slider-wrapper {
            --slider-gap: 20px;
          }
          
          .section-title-heading {
            font-size: 28px;
          }
        }

        @media (max-width: 640px) {
          .slider-wrapper {
            --slider-gap: 0px;
          }

          .slider-container {
            padding: 20px 30px;
          }

          .section-title-heading {
            font-size: 24px;
          }
          
          .fe-box img { width: 120px; height: 120px; }
          .fe-box h6 { font-size: 13px; padding: 6px 15px; }
          .package-description-html { font-size: 12px; }
        }
      `}</style>

      <section id="feature">
        <div className="section-title-box">
          <h6 className="section-subtitless">Our Services</h6>
          <h2 className="section-title-heading">Health Checkup Plan</h2>
          <div className="section-title-underline"></div>
        </div>

        <div style={{ overflow: "hidden" }}>
          <div
            className="slider-wrapper"
            style={{
              '--items-per-view': itemsPerView,
              '--current-index': currentIndex,
              transform: `translateX(calc(-1 * var(--current-index) * (100% / var(--items-per-view) + var(--slider-gap, 30px) / var(--items-per-view))))`,
              transition: currentIndex === 0 ? "none" : "0.5s ease"
            }}
          >
            {infinitePlans.map((plan, index) => (
              <div
                className="fe-box"
                key={`${plan.id}-${index}`}
                onClick={() => handlePlanClick(plan.id)}
                style={{ cursor: "pointer" }}
              >
                <img src={plan.img} alt={plan.title} />
                <h6 style={{ background: plan.gradient }}>{plan.title}</h6>
                <div 
                  className="package-description-html"
                  dangerouslySetInnerHTML={{ __html: plan.description }}
                />
                <div className="price">₹ {formatPrice(plan.price)}/-</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}