import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/visitinghours.jpg";

const Equipment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [equipmentData, setEquipmentData] = useState([]);
  const [equipmentImages, setEquipmentImages] = useState([]);
  const [activeSection, setActiveSection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  

  const API_URL_EQUIPMENT = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Equipment/api_equipment_list`;
  const API_URL_EQUIPMENT_IMAGES = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Equipment_image/api_equipment_image_list`;

  const createSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const getSectionFromUrl = () => {
    const hash = location.hash.replace('#', '');
    return hash || null;
  };

  useEffect(() => {
    fetchEquipmentList();
  }, []);

  useEffect(() => {
    if (equipmentData.length > 0) {
      const urlSection = getSectionFromUrl();
      
      if (urlSection) {
        const equipment = equipmentData.find(
          eq => createSlug(eq.tag_name) === urlSection
        );
        
        if (equipment) {
          setActiveSection(equipment.id);
        } else {
          const firstSlug = createSlug(equipmentData[0].tag_name);
          navigate(`/equipments#${firstSlug}`, { replace: true });
          setActiveSection(equipmentData[0].id);
        }
      } else {
        const firstSlug = createSlug(equipmentData[0].tag_name);
        navigate(`/equipments#${firstSlug}`, { replace: true });
        setActiveSection(equipmentData[0].id);
      }
    }
  }, [equipmentData, location.hash, navigate]);

  useEffect(() => {
    if (activeSection) {
      fetchEquipmentImages(activeSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showPreviousImage();
      } else if (e.key === 'ArrowRight') {
        showNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, currentImageIndex]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [lightboxOpen]);

  const fetchEquipmentList = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL_EQUIPMENT);
      const result = await response.json();
      
      if (result.status === "success" && result.data.length > 0) {
        setEquipmentData(result.data);
      }
    } catch (error) {
      console.error("Error fetching equipment:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEquipmentImages = async (equipmentId) => {
    try {
      const response = await fetch(
        `${API_URL_EQUIPMENT_IMAGES}?equipment_id=${equipmentId}`
      );
      const result = await response.json();
      
      if (result.status === "success") {
        setEquipmentImages(result.data);
      } else {
        setEquipmentImages([]);
      }
    } catch (error) {
      console.error("Error fetching equipment images:", error);
      setEquipmentImages([]);
    }
  };

  const getCurrentEquipment = () => {
    return equipmentData.find((eq) => eq.id === activeSection) || {};
  };

  const handleSectionChange = (equipment) => {
    const slug = createSlug(equipment.tag_name);
    navigate(`/equipments#${slug}`);
    setActiveSection(equipment.id);
  };

  const getEquipmentLinks = () => {
    return equipmentData.map(equipment => ({
      id: equipment.id,
      name: equipment.tag_name,
      url: `/equipments#${createSlug(equipment.tag_name)}`
    }));
  };

  // Lightbox functions
  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const showNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === equipmentImages.length - 1 ? 0 : prev + 1
    );
  };

  const showPreviousImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? equipmentImages.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <>
        <Header equipmentLinks={getEquipmentLinks()} />
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '60vh',
          fontSize: '20px',
          color: '#064972'
        }}>
          Loading Equipment...
        </div>
        <Footer />
      </>
    );
  }

  const currentEquipment = getCurrentEquipment();
  
    const stripHtmlTags = (html) => {
    if (!html) return "";
    
  
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    
    
    let text = tempDiv.textContent || tempDiv.innerText || "";
    
 
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
  };

  return (
    <>
      <Header equipmentLinks={getEquipmentLinks()} />

      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            height: 440px;
            overflow: hidden;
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
            transition: transform 0.3s ease;
          }

          .page-header__overlay {
            position: absolute;
            inset: 0;
            background: rgba(6, 73, 114, 0.55);
          }

          .page-header__content {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            text-align: center;
            padding: 0 20px;
            z-index: 1;
          }

          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 20px;
            background: linear-gradient(90deg, #064972, #064972);
            color: #fff;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
          }

          .thm-breadcrumb {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .thm-breadcrumb li {
            display: inline-block;
            font-size: 16px;
            margin-top: 10px;
            font-weight: 600;
          }

          .thm-breadcrumb li a {
            color: #fff;
            margin-top: 10px;
            text-decoration: none;
            transition: color 0.3s ease;
          }

          .thm-breadcrumb li a:hover {
            color: #14A2A3;
          }

          @media (max-width: 768px) {
            .page-header__bottom {
              flex-direction: column;
              gap: 6px;
              align-items: flex-start;
            }
            .page-header__bottom h3 {
              font-size: 24px;
            }
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>

        <div className="page-header__overlay"></div>

        <div className="page-header__content"></div>
      </section>

<section className="containeraa">
  <div className="page-header__bottom">
    <h3>{currentEquipment.tag_name || "Equipments"}</h3>

    <ul className="thm-breadcrumb">
      <li>
        <a href="/">Home</a> /{" "}
        <span className="breadcrumb-static">Services</span> /{" "}
        <span>{currentEquipment.tag_name}</span>
      </li>
    </ul>
  </div>
</section>

      <section className="equipment-nav">
        <style>{`
           

          .nav-container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .nav-buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
          }

          .nav-btn {
            padding: 16px 32px;
            background: #fff;
            color: #064972;
            border: 2px solid #e2e8f0;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
            text-decoration: none;
            display: inline-block;
          }

          .nav-btn:hover {
            background: #fff;
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgb(20, 163, 163);
            border-color: #14A2A3;
            color: #14A2A3;
          }

          .nav-btn.active {
            background: linear-gradient(135deg, #14A2A3, #064972);
            color: #fff;
            border-color: transparent;
            box-shadow: 0 8px 30px rgba(20, 162, 163, 0.4);
          }

          @media (max-width: 768px) {
            .equipment-nav {
              padding: 30px 15px 20px;
            }
            .nav-btn {
              padding: 12px 20px;
              font-size: 14px;
            }
          }
        `}</style>

 
      </section>

      <section className="equipment-content">
        <style>{`
          .equipment-content {
            padding: 60px 20px 100px;
            background: linear-gradient(180deg, #ffffff, #f0f9ff, #ffffff);
            min-height: 600px;
          }

          .content-container {
            max-width: 1200px;
            margin: 0 auto;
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

          .section-header {
            text-align: center;
            margin-bottom: 50px;
          }

          .section-title {
            font-size: 42px;
            font-weight: 900;
            background: linear-gradient(135deg, #064972 0%, #14A2A3 50%, #064972 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 20px;
          }

          .section-description {
            font-size: 18px;
            color: #475569;
            line-height: 1.9;
            max-width: 1100px;
            margin: 0 auto;
            padding: 0 20px;
            text-align: justify;
          }

          .images-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 35px;
            margin-top: 50px;
          }

          .image-card {
            background: #fff;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
            transition: all 0.4s ease;
            border: 2px solid transparent;
            cursor: pointer;
          }

          .image-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 25px 60px rgba(20, 162, 163, 0.25);
            border-color: #14A2A3;
          }

          .image-wrapper {
            position: relative;
            width: 100%;
            height: 280px;
            background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
            overflow: hidden;
          }

          .image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
          }

          .image-card:hover img {
            transform: scale(1.1);
          }

          .image-content {
            padding: 25px;
          }

          .image-title {
            font-size: 20px;
            font-weight: 800;
            color: #064972;
            margin-bottom: 12px;
            line-height: 1.3;
          }

          .no-images {
            text-align: center;
            padding: 60px 20px;
            color: #64748b;
            font-size: 18px;
          }

          /* Lightbox Styles */
          .lightbox-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
          }

          .lightbox-container {
            position: relative;
            max-width: 90%;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .lightbox-image-wrapper {
            position: relative;
            max-width: 100%;
            max-height: 80vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .lightbox-image {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          }

          .lightbox-close {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff4444;
            border: none;
            color: #fff;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 28px;
            font-weight: bold;
            transition: all 0.3s ease;
            z-index: 10001;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          }

          .lightbox-close:hover {
            background: #ff0000;
            transform: rotate(90deg) scale(1.1);
            box-shadow: 0 6px 20px rgba(255, 0, 0, 0.5);
          }

          .lightbox-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(20, 162, 163, 0.9);
            border: none;
            color: #fff;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 32px;
            font-weight: bold;
            transition: all 0.3s ease;
            z-index: 10000;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          }

          .lightbox-nav:hover {
            background: #14A2A3;
            transform: translateY(-50%) scale(1.15);
            box-shadow: 0 6px 20px rgba(20, 162, 163, 0.6);
          }

          .lightbox-nav.prev {
            left: 20px;
          }

          .lightbox-nav.next {
            right: 20px;
          }

          .lightbox-info {
            margin-top: 20px;
            text-align: center;
            color: #fff;
          }

          .lightbox-title {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 10px;
            color: #fff;
          }

          .lightbox-counter {
            font-size: 18px;
            color: #14A2A3;
            font-weight: 600;
          }

          @media (max-width: 768px) {
            .section-title {
              font-size: 32px;
            }
            .section-description {
              font-size: 16px;
            }
            .images-grid {
              grid-template-columns: 1fr;
              gap: 25px;
            }

            .lightbox-nav {
              width: 45px;
              height: 45px;
              font-size: 26px;
            }

            .lightbox-nav.prev {
              left: 10px;
            }

            .lightbox-nav.next {
              right: 10px;
            }

            .lightbox-close {
              top: 15px;
              right: 15px;
              width: 45px;
              height: 45px;
              font-size: 24px;
            }

            .lightbox-title {
              font-size: 18px;
            }

            .lightbox-counter {
              font-size: 16px;
            }
          }
        `}</style>

        <div className="content-container" key={activeSection}>
          <div className="section-header">
            <h2 className="section-title">{currentEquipment.title}</h2>
            
            <div className="section-description"   dangerouslySetInnerHTML={{ __html: currentEquipment.description }} />
            
             
          </div>

          {equipmentImages.length > 0 ? (
            <div className="images-grid">
              {equipmentImages.map((image, index) => (
                <div 
                  className="image-card" 
                  key={image.id}
                  onClick={() => openLightbox(index)}
                >
                  <div className="image-wrapper">
                    <img src={image.image_url} alt={image.image_title} />
                  </div>
                  <div className="image-content">
                    <h3 className="image-title">{image.image_title}</h3>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-images">
              <p>No images available for this equipment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && equipmentImages.length > 0 && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              ×
            </button>

            <div className="lightbox-image-wrapper">
              {equipmentImages.length > 1 && (
                <>
                  <button className="lightbox-nav prev" onClick={showPreviousImage}>
                    ‹
                  </button>
                  <button className="lightbox-nav next" onClick={showNextImage}>
                    ›
                  </button>
                </>
              )}
              
              <img 
                src={equipmentImages[currentImageIndex].image_url} 
                alt={equipmentImages[currentImageIndex].image_title}
                className="lightbox-image"
              />
            </div>

            <div className="lightbox-info">
              <h3 className="lightbox-title">
                {equipmentImages[currentImageIndex].image_title}
              </h3>
              <p className="lightbox-counter">
                {currentImageIndex + 1} / {equipmentImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Equipment;

export const fetchEquipmentLinksForHeader = async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Equipment/api_equipment_list`);
    const result = await response.json();
    
    if (result.status === "success" && result.data.length > 0) {
      return result.data.map(equipment => ({
        id: equipment.id,
        name: equipment.tag_name,
        url: `/equipments#${equipment.tag_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`
      }));
    }
  } catch (error) {
    console.error("Error fetching equipment links:", error);
  }
  return [];
};