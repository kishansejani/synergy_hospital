import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_SPECIALITIES_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/specialities/api_specialities`;
const API_HEALTH_PACKAGES_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/Helthpackage/api_health_packages`;
const API_DOCTORS_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Doctor/api_doctors`;
const API_EQUIPMENT_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Equipment/api_equipment_list`;

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [specialities, setSpecialities] = useState([]);
  const [healthPackages, setHealthPackages] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const middleRef = useRef(null);
  const mobileNavRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const createSlug = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  // Function to handle hash navigation and smooth scrolling
  const scrollToHash = (hash) => {
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    }
  };

  // Handle hash navigation on location change
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      scrollToHash(hash);
    }
  }, [location]);

  useEffect(() => {

    axios.get(API_SPECIALITIES_URL)
      .then(res => {
        if (res.data.status === "success") {
          setSpecialities(res.data.data);
        }
      })
      .catch(err => console.error("Specialities API Error:", err));


    axios.get(API_HEALTH_PACKAGES_URL)
      .then(res => {
        if (res.data.status === "success") {
          setHealthPackages(res.data.data);
        }
      })
      .catch(err => console.error("Health Packages API Error:", err));

    axios.get(API_DOCTORS_URL)
      .then(res => {
        if (res.data.status === "success") {
          setDoctors(res.data.data);
        }
      })
      .catch(err => console.error("Doctors API Error:", err));


    axios.get(API_EQUIPMENT_URL)
      .then(res => {
        if (res.data.status === "success") {
          setEquipment(res.data.data);
        }
      })
      .catch(err => console.error("Equipment API Error:", err));

    const handleScroll = () => {
      const middle = middleRef.current;
      if (!middle) return;
      if (window.scrollY > 140) {
        middle.classList.add("shrink");
      } else {
        middle.classList.remove("shrink");
      }
    };
    window.addEventListener("scroll", handleScroll);

    const handleDocClick = (e) => {
      if (e.target.closest('.mobile-hamburger')) return;
      if (mobileOpen && mobileNavRef.current && !mobileNavRef.current.contains(e.target)) {
        setMobileOpen(false);
        setMobileDropdowns({});
      }
    };
    document.addEventListener("click", handleDocClick);

    // var Tawk_API = window.Tawk_API || {},
    //   Tawk_LoadStart = new Date();
    // (function () {
    //   var s1 = document.createElement("script"),
    //     s0 = document.getElementsByTagName("script")[0];
    //   s1.async = true;
    //   s1.src = "https://embed.tawk.to/6978a79b6bd412198950625e/1jfvkte2d";
    //   s1.charset = "UTF-8";
    //   s1.setAttribute("crossorigin", "*");
    //   s0.parentNode.insertBefore(s1, s0);
    // })();

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: "en", layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE },
        "google_translate_element"
      );
    };
    const gtScript = document.createElement("script");
    gtScript.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    gtScript.type = "text/javascript";
    document.body.appendChild(gtScript);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleDocClick);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = [];

    specialities.forEach(item => {
      if (item.name.toLowerCase().includes(query)) {
        results.push({
          type: "Speciality",
          name: item.name,
          id: item.id,
          icon: "fa-stethoscope",
          link: `/specialities/${item.id}`
        });
      }
    });


    doctors.forEach(item => {
      if (
        item.name.toLowerCase().includes(query) ||
        (item.specialty && item.specialty.toLowerCase().includes(query))
      ) {
        results.push({
          type: "Doctor",
          name: item.name,
          id: item.id,
          specialty: item.specialty,
          icon: "fa-user-md",
          link: `/doctor/${item.id}`
        });
      }
    });


    healthPackages.forEach(item => {
      if (item.title.toLowerCase().includes(query)) {
        results.push({
          type: "Health Package",
          name: item.title,
          id: item.id,
          icon: "fa-heart-pulse",
          link: `/health-package/${item.id}`
        });
      }
    });

    setSearchResults(results.slice(0, 10));
  }, [searchQuery, specialities, doctors, healthPackages]);

  const toggleMobileDropdown = (key) => {
    setMobileDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSpecialityClick = (specialityName) => {
    navigate(`/specialities/${encodeURIComponent(specialityName)}`);
  };

  const handlePackageClick = (id) => {
    navigate(`/health-package/${id}`);
  };

  const handleEquipmentClick = (equipmentItem) => {
    const slug = createSlug(equipmentItem.tag_name);
    navigate(`/equipments#${slug}`);
  };

  const handleSearchResultClick = (link) => {
    navigate(link);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  // Handle hash link clicks
  const handleHashLinkClick = (e, path, hash) => {
    e.preventDefault();

    // Check if we're already on the target page
    const targetPath = path.split('#')[0];
    const currentPath = location.pathname;

    if (currentPath === targetPath) {
      // Same page - just scroll to hash
      scrollToHash(hash);
      // Update URL without reload
      window.history.pushState({}, '', `${path}#${hash}`);
    } else {
      // Different page - navigate with hash
      navigate(`${path}#${hash}`);
    }
  };

  const Arrow = ({ open }) => (
    <i
      className="fa fa-chevron-down arrow"
      aria-hidden
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .25s" }}
    ></i>
  );

  return (
    <>
      <header className="main-header">
        <div className="top-header fade-in">
          <div className="top-header__wrapper containercs">
            <ul className="top-header-links">
              <li><a href="/international-patients">International Patients</a></li>
              <li><a href="/health-checkup">Health CheckUp</a></li>
              <li>
                <a
                  href="http://pp.synergyhospital.co.in:85/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Patient Portal
                </a>
              </li>
              <li><a href="/synergy-first-app">Synergy First App</a></li>
              <li><a href="/star-synergy">Star Synergy</a></li>
            </ul>

            <div className="translate-chat">
              <div className="top-header__email">
                <a href="mailto:enquiry@synergyhospital.co.in">
                  <i className="fa fa-envelope" /> enquiry@synergyhospital.co.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="middle-header fade-in" id="middleHeader" ref={middleRef}>
          <div className="middle-header__wrapper containercf">
            <div className="middle-left">
              <a href="Synergyhome">
                <img src="/src/assets/logo.png" alt="Logo" className="header-logo" />
              </a>
            </div>

            <div className="middle-right-actions">
              <div className="header-search-box">
                <button
                  type="button"
                  className="search-btn"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open search"
                >
                  <i className="fa fa-search" />
                </button>
              </div>
              <button
                className="mobile-hamburger"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileOpen(true);
                }}
                aria-label="Open menu"
              >
                <i className="fa fa-bars"></i>
              </button>
            </div>

            <div className="middle-row">
              <div className="info-card">
                <img
                  src="/src/assets/images/emergancys.png"
                  alt="Emergency"
                  className="info-icon-img"
                />
                <div>
                  <p style={{ color: 'red' }}>EMERGENCY</p>
                  <div className="contact-numbers">
                    <a href="tel:+919512140058">+91 95121 40058</a>
                    <a href="tel:+0281 6195050/60">0281 6195050/60</a>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <img
                  src="/src/assets/images/workinghours1.png"
                  alt="Working Hours"
                  className="info-icon-img"
                />
                <div>
                  <p>HELPLINE</p>
                  <div className="contact-numbers">
                    <a href="tel:+919512140059">+91 95121 40059</a>
                    <a href="tel:02816195000">0281 6195000</a>
                  </div>
                </div>
              </div>

              <div className="info-card appointment-card-special">
                <div className="appointment-icon-wrapper">
                  <i className="fa fa-calendar-check" />
                  <span className="pulse-ring"></span>
                </div>
                <div className="appointment-content">
                  <a href="/appointment" className="btn-appointment-primary">
                    <i className="fa fa-calendar-plus"></i>
                    <span>Book Appointment</span>
                  </a>
                  <a href="/peripheral-opds" className="btn-appointment-secondary">
                    <i className="fa fa-clock"></i>
                    <span>Peripheral OPDs</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-header fade-in">
          <div className="containerca">
            <nav className="main-menu" aria-label="Primary Navigation">
              <ul className="main-menu__list">
                <li><a href="/Synergyhome">Home</a></li>
                <li className="dropdown">
                  <a href="/about-us">
                    About Us <i className="fa fa-chevron-down" />
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <a
                        href="/about-us#introduction"
                        onClick={(e) => handleHashLinkClick(e, '/about-us', 'introduction')}
                      >
                        <i className="fa fa-eye" /> Overview
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about-us#management"
                        onClick={(e) => handleHashLinkClick(e, '/about-us', 'management')}
                      >
                        <i className="fa fa-users" /> Management
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about-us#accrediations"
                        onClick={(e) => handleHashLinkClick(e, '/about-us', 'accrediations')}
                      >
                        <i className="fa fa-certificate" /> Accrediations
                      </a>
                    </li>
                    <li>
                      <a
                        href="/about-us#infrastructure"
                        onClick={(e) => handleHashLinkClick(e, '/about-us', 'infrastructure')}
                      >
                        <i className="fa fa-bullseye" /> Infrastructure
                      </a>
                    </li>
                    <li><a href="/academics"><i className="fas fa-graduation-cap"></i> Academics</a></li>
                  </ul>
                </li>

                <li className="dropdown">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    specialities <i className="fa fa-chevron-down" />
                  </a>
                  <ul className="dropdown-menu scrollable-dropdown">
                    {specialities.map((speciality) => (
                      <li key={speciality.id}>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handleSpecialityClick(speciality.id);
                          }}
                        >
                          <i className="fa fa-stethoscope"></i> {speciality.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>

                <li><a href="/doctors">Doctors</a></li>

                <li className="dropdown">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Services <i className="fa fa-chevron-down" />
                  </a>
                  <ul className="dropdown-menu">
                    <li><a href="/clinical-excellence"><i className="fa fa-stethoscope" /> Clinical Excellence</a></li>
                    <li className="dropdown-sub">
                      <a href="/health-checkup">
                        <i className="fa fa-notes-medical" /> Health Checkup Plan
                        <i className="fa fa-chevron-right sub-arrow" />
                      </a>
                      <ul className="dropdown-submenu scrollable-dropdown">
                        {healthPackages.map((pkg) => (
                          <li key={pkg.id}>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePackageClick(pkg.id);
                              }}
                            >
                              <i className="fa fa-heart-pulse me-2" />
                              {pkg.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>





                    {equipment.map((equipmentItem) => (
                      <li key={equipmentItem.id}>
                        <a
                          href={`/radiology`}
                          onClick={(e) => {
                            e.preventDefault();


                            handleEquipmentClick(equipmentItem);


                            const slug = createSlug(equipmentItem.tag_name);
                            window.history.pushState({}, "", `/${slug}`);
                          }}
                        >
                          <i className="fas fa-microscope" />
                          {equipmentItem.tag_name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>

                <li className="dropdown">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Newsroom <i className="fa fa-chevron-down" />
                  </a>
                  <ul className="dropdown-menu">
                    <li><a href="/news-events"><i className="fa fa-newspaper" /> News & Events</a></li>
                    <li className="dropdown-sub">
                      <a href="#">
                        <i className="fa fa-images" /> Gallery
                        <i className="fa fa-chevron-right sub-arrow" />
                      </a>
                      <ul className="dropdown-submenu">
                        <li><a href="/gallery"><i className="fa fa-hospital" /> Hospital Facility Image Gallery</a></li>
                        <li><a href="/event-gallery"><i className="fa fa-images" /> Event Gallery</a></li>
                        <li><a href="/video-gallery"><i className="fa fa-video" /> Video Gallery</a></li>
                      </ul>
                    </li>
                    <li><a href="/certifications"><i className="fa fa-certificate" /> Certifications</a></li>
                    <li><a href="/awards"><i className="fa fa-award" /> Awards</a></li>
                    <li><a href="/press-release"><i className="fa fa-bullhorn" /> Press Release</a></li>
                    <li><a href="/patient-testimonials"><i className="fa fa-comment-medical" /> Patient Testimonials</a></li>
                    <li><a href="/bmw-reports"><i className="fa fa-file-pdf" /> BMW Reports</a></li>
                    <li><a href="/quality-indicators"><i className="fa fa-file-text" /> Quality Indicators</a></li>
                  </ul>
                </li>

                <li><a href="/career">Careers</a></li>
                <li><a href="/blogs">Blogs</a></li>
                <li><a href="/contact-us">Contact Us</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <div className={`mobile-nav-overlay ${mobileOpen ? "open" : ""}`} onClick={() => setMobileOpen(false)}></div>
      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`} ref={mobileNavRef} role="dialog" aria-modal={mobileOpen}>
        <div className="mobile-nav-inner">
          <div className="mobile-top">
            <a href="/Synergyhome" className="mobile-logo">
              <img src="/src/assets/logo.png" alt="logo" />
            </a>
            <button className="mobile-close" onClick={(e) => { e.stopPropagation(); setMobileOpen(false); }} aria-label="Close menu">&times;</button>
          </div>

          <ul className="mobile-menu">
            <li><a href="/Synergyhome" onClick={() => setMobileOpen(false)}>Home</a></li>

            <li>
              <button
                className="m-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMobileDropdown('about');
                }}
              >
                About Us <Arrow open={mobileDropdowns['about']} />
              </button>
              <ul className={`m-sub ${mobileDropdowns['about'] ? 'open' : ''}`}>
                <li><a href="/about-us#introduction" onClick={(e) => { handleHashLinkClick(e, '/about-us', 'introduction'); setMobileOpen(false); }}>Overview</a></li>
                <li><a href="/about-us#management" onClick={(e) => { handleHashLinkClick(e, '/about-us', 'management'); setMobileOpen(false); }}>Management</a></li>
                <li><a href="/about-us#accrediations" onClick={(e) => { handleHashLinkClick(e, '/about-us', 'accrediations'); setMobileOpen(false); }}>Accrediations</a></li>
                <li><a href="/about-us#infrastructure" onClick={(e) => { handleHashLinkClick(e, '/about-us', 'infrastructure'); setMobileOpen(false); }}>Infrastructure</a></li>
                <li><a href="/academics" onClick={() => setMobileOpen(false)}>Academics</a></li>
              </ul>
            </li>

            <li>
              <button
                className="m-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMobileDropdown('specialities');
                }}
              >
                Specialities <Arrow open={mobileDropdowns['specialities']} />
              </button>
              <ul className={`m-sub ${mobileDropdowns['specialities'] ? 'open' : ''}`}>
                {specialities.map((s) => (
                  <li key={s.id}>
                    <a href="#" onClick={(e) => { e.preventDefault(); handleSpecialityClick(s.id); setMobileOpen(false); }}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li><a href="/doctors" onClick={() => setMobileOpen(false)}>Doctors</a></li>

            <li>
              <button
                className="m-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMobileDropdown('services');
                }}
              >
                Services <Arrow open={mobileDropdowns['services']} />
              </button>
              <ul className={`m-sub ${mobileDropdowns['services'] ? 'open' : ''}`}>
                <li><a href="/clinical-excellence" onClick={() => setMobileOpen(false)}>Clinical Excellence</a></li>
                <li>
                  <button
                    className="m-toggle-sub"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMobileDropdown('healthCheckup');
                    }}
                  >
                    Health Checkup Plan <Arrow open={mobileDropdowns['healthCheckup']} />
                  </button>
                  <ul className={`m-sub-sub ${mobileDropdowns['healthCheckup'] ? 'open' : ''}`}>
                    {healthPackages.map((pkg) => (
                      <li key={pkg.id}>
                        <a href="#" onClick={(e) => { e.preventDefault(); handlePackageClick(pkg.id); setMobileOpen(false); }}>
                          {pkg.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                {equipment.map((item) => (
                  <li key={item.id}>
                    <a href="#" onClick={(e) => { e.preventDefault(); handleEquipmentClick(item); setMobileOpen(false); }}>
                      {item.tag_name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <button
                className="m-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMobileDropdown('newsroom');
                }}
              >
                Newsroom <Arrow open={mobileDropdowns['newsroom']} />
              </button>
              <ul className={`m-sub ${mobileDropdowns['newsroom'] ? 'open' : ''}`}>
                <li><a href="/news-events" onClick={() => setMobileOpen(false)}>News & Events</a></li>
                <li><a href="/gallery" onClick={() => setMobileOpen(false)}>Facility Gallery</a></li>
                <li><a href="/event-gallery" onClick={() => setMobileOpen(false)}>Event Gallery</a></li>
                <li><a href="/video-gallery" onClick={() => setMobileOpen(false)}>Video Gallery</a></li>
                <li><a href="/certifications" onClick={() => setMobileOpen(false)}>Certifications</a></li>
                <li><a href="/awards" onClick={() => setMobileOpen(false)}>Awards</a></li>
                <li><a href="/press-release" onClick={() => setMobileOpen(false)}>Press Release</a></li>
                <li><a href="/patient-testimonials" onClick={() => setMobileOpen(false)}>Testimonials</a></li>
                <li><a href="/bmw-reports" onClick={() => setMobileOpen(false)}>BMW Reports</a></li>
              </ul>
            </li>

            <li><a href="/career" onClick={() => setMobileOpen(false)}>Careers</a></li>
            <li><a href="/blogs" onClick={() => setMobileOpen(false)}>Blogs</a></li>
            <li><a href="/contact-us" onClick={() => setMobileOpen(false)}>Contact Us</a></li>
          </ul>
        </div>
      </div>


      {searchOpen && (
        <div className="search-modal-overlay" onClick={() => setSearchOpen(false)}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <button className="search-modal-close" onClick={() => setSearchOpen(false)}>
              <i className="fa fa-times"></i>
            </button>
            <div className="search-modal-content">
              <h2>Search Hospital Services</h2>
              <div className="search-input-wrapper">
                <i className="fa fa-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search for doctors, specialities, services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>

              {searchQuery.trim() !== "" && (
                <div className="search-results">
                  {searchResults.length > 0 ? (
                    <>
                      <h3>Search Results ({searchResults.length})</h3>
                      <div className="results-list">
                        {searchResults.map((result, index) => (
                          <div
                            key={index}
                            className="result-item"
                            onClick={() => handleSearchResultClick(result.link)}
                          >
                            <div className="result-icon">
                              <i className={`fa ${result.icon}`}></i>
                            </div>
                            <div className="result-info">
                              <div className="result-name">{result.name}</div>
                              <div className="result-type">
                                {result.type}
                                {result.specialty && ` • ${result.specialty}`}
                              </div>
                            </div>
                            <i className="fa fa-chevron-right result-arrow"></i>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="no-results">
                      <i className="fa fa-search" style={{ fontSize: '48px', color: '#ccc', marginBottom: '16px' }}></i>
                      <p>No results found for "{searchQuery}"</p>
                      <p style={{ fontSize: '14px', color: '#999' }}>Try searching for doctors, specialities, or health packages</p>
                    </div>
                  )}
                </div>
              )}

              {searchQuery.trim() === "" && (
                <div className="search-suggestions">
                  <h3>Popular Searches</h3>
                  <div className="suggestion-tags">
                    {specialities.slice(0, 6).map((speciality) => (
                      <a
                        key={speciality.id}
                        href="#"
                        className="tag"
                        onClick={(e) => {
                          e.preventDefault();
                          handleSearchResultClick(`/specialities/${speciality.id}`);
                        }}
                      >
                        {speciality.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* Search Results Styles */
        .search-results {
          margin-top: 24px;
        }

        .search-results h3 {
          margin: 0 0 16px 0;
          color: #333;
          font-size: 18px;
          font-weight: 600;
        }

        .contact-numbers {
          display: flex;
          flex-direction: column;
          gap: 3px;
          align-items: flex-start;
        }

        .contact-numbers a {
          font-size: 14px;
          font-weight: 600;
          color: #000;
          line-height: 1.2;
          text-decoration: none;
          letter-spacing: 0.5px;
        }

        .results-list {
          max-height: 400px;
          overflow-y: auto;
          border-radius: 12px;
          background: #f8f9fa;
          padding: 8px;
        }

        .results-list::-webkit-scrollbar {
          width: 6px;
        }

        .results-list::-webkit-scrollbar-track {
          background: #e9ecef;
          border-radius: 10px;
        }

        .results-list::-webkit-scrollbar-thumb {
          background: #667eea;
          border-radius: 10px;
        }

        .result-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: white;
          border-radius: 10px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }

        .result-item:hover {
          transform: translateX(8px);
          border-color: #667eea;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .result-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .result-icon i {
          color: white;
          font-size: 20px;
        }

        .result-info {
          flex: 1;
        }

        .result-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 4px;
        }

        .result-type {
          font-size: 13px;
          color: #666;
        }

        .result-arrow {
          color: #999;
          font-size: 14px;
          transition: transform 0.3s ease;
        }

        .result-item:hover .result-arrow {
          transform: translateX(4px);
          color: #667eea;
        }

        .no-results {
          text-align: center;
          padding: 60px 20px;
          color: #666;
        }

        .no-results p {
          margin: 8px 0;
          font-size: 16px;
        }

        :root {
          --primary-teal: #0984E3;
          --primary-blue: #00B894;
          --white: #fff;
          --dark: #0a0a0a;
          --glass-bg: rgba(255,255,255,0.85);
          --shadow-sm: 0 2px 10px rgba(31,6,255,0.08);
          --shadow-md: 0 4px 20px rgba(31,6,255,0.12);
          --shadow-lg: 0 8px 30px rgba(31,6,255,0.15);
          --transition: all .3s cubic-bezier(.4,0,.2,1);
        }

        .containercs { max-width: 1400px; margin: 0 auto; padding: 0 15px; }
        .containercf { max-width: 1400px; margin: 0 auto; padding: 0 15px; }
        .containerca { max-width: 1400px; margin: 0 auto; padding: 0 15px; }

        .main-header { position: fixed; top: 0; left: 0; width: 100%; background-color: white; z-index: 5000; font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; }

        .top-header { background: linear-gradient(135deg, #064972, #0B7CB2, #53D1A2); padding: 0px 0; font-size: 14px; font-weight: 500; letter-spacing: 0.6px; box-shadow: var(--shadow-md); color: var(--white); border-bottom: 1px solid rgba(255,255,255,0.08); position: relative; overflow: hidden; }

        .top-header::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent); transition: left 0.6s; }

        .top-header:hover::before { left: 100%; }

        .top-header__wrapper { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }

        .top-header-links { display: flex; gap: 20px; list-style: none; margin: 0; padding: 0; }

        .top-header-links li a { color: var(--white); text-decoration: none; opacity: 0.95; transition: all 0.3s ease; position: relative; padding: 5px 10px; border-radius: 4px; }

        .top-header-links li a::before { content: ''; position: absolute; bottom: 0; left: 50%; width: 0; height: 2px; background: var(--white); transform: translateX(-50%); transition: width 0.3s ease; }

        .top-header-links li a:hover { opacity: 1; background: rgba(255,255,255,0.1); transform: translateY(-2px); }

        .top-header-links li a:hover::before { width: 80%; }

        .translate-chat { display: flex; align-items: center; gap: 18px; }

        .top-header__email a { display: flex; align-items: center; gap: 8px; color: var(--white); text-decoration: none; font-weight: 400; padding: 6px 12px; border-radius: 6px; transition: all 0.3s ease; }

        .top-header__email a i { transition: transform 0.3s ease; }

        .middle-header { background: var(--glass-bg); backdrop-filter: blur(20px); padding: 10px 0; z-index: 1500; transition: var(--transition); border-bottom: 1px solid rgba(31,6,255,0.08); position: relative; }

        .middle-header.shrink { box-shadow: var(--shadow-md); padding: 10px 0; }

        .middle-header__wrapper { display: flex; justify-content: space-between; align-items: center; gap: 40px; flex-wrap: wrap; }

        .middle-left { display: flex; align-items: center; gap: 16px; margin-left: 20px; }

        .header-logo { height: 80px; object-fit: contain; filter: drop-shadow(0 2px 8px rgba(31,6,255,0.08)); transition: all 0.3s ease; }

        .middle-row { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; margin-left: auto; margin-right: auto; }

        .info-icon-img { width: 44px; height: 44px; object-fit: contain; filter: drop-shadow(0 2px 6px rgba(31,6,255,0.15)); transition: all 0.3s ease; }

        .info-card { display: flex; align-items: center; gap: 12px; background: #ffffff; padding: 12px 20px; border-radius: 10px; min-width: 220px; justify-content: center; position: relative; transition: all 0.3s ease; }

        .info-card i { font-size: 26px; color: #1081e0; }

        .info-card::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(31,6,255,0.05), transparent); transition: left 0.5s; }

        .info-card p { margin: 0; font-size: 15px; font-weight: 500; color: #0077CC; text-align: left; }

        .info-card strong { font-size: 14px; color: var(--dark); }

        .appointment-card-special { min-width: 280px !important; background: #0077CC; border: none !important; padding: 16px 24px; box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35); position: relative; overflow: hidden; }

        .appointment-card-special::before { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); }

        .appointment-icon-wrapper { position: relative; display: flex; align-items: center; justify-content: center; }

        .appointment-icon-wrapper i { font-size: 32px !important; color: #ffffffff !important; z-index: 2; }

        .pulse-ring { position: absolute; width: 50px; height: 50px; border: 3px solid rgba(255, 255, 255, 0.6); border-radius: 50%; animation: pulse 2s infinite; }

        @keyframes pulse { 0% { transform: scale(0.8); opacity: 1; } 100% { transform: scale(1.8); opacity: 0; } }

        .appointment-content { display: flex; flex-direction: row; gap: 12px; align-items: center; }

        .btn-appointment-primary, .btn-appointment-secondary { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; transition: all 0.3s ease; background: rgba(255, 255, 255, 0.95); color: #002fffff; border: none; }

        .btn-appointment-primary { background: #fff; color: #002fffff; }

        .btn-appointment-primary:hover { background: #f8f9ff; transform: translateX(5px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }

        .btn-appointment-secondary:hover { background: #fff; transform: translateX(5px); }

        .btn-appointment-primary i, .btn-appointment-secondary i { font-size: 14px; }

        .header-search-box button { background: #0077cc; border: none; padding: 8px 14px; color: #fff; border-radius: 20px; cursor: pointer; transition: all 0.3s ease; }

        .header-search-box button:hover { background: var(--primary-blue); transform: scale(1.1); }

        .search-modal-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(8px); z-index: 9999; display: flex; align-items: flex-start; justify-content: center; padding-top: 100px; animation: fadeIn 0.3s ease; }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .search-modal { background: white; border-radius: 20px; width: 90%; max-width: 700px; padding: 40px; position: relative; animation: slideDown 0.3s ease; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3); }

        @keyframes slideDown { from { transform: translateY(-50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .search-modal-close { position: absolute; top: 20px; right: 20px; background: #f0f0f0; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; }

        .search-modal-close:hover { background: #e0e0e0; transform: rotate(90deg); }

        .search-modal-close i { font-size: 20px; }

        .search-modal-content h2 { margin: 0 0 20px 0; color: #333; font-size: 28px; }

        .search-input-wrapper { position: relative; margin-bottom: 30px; }

        .search-input-wrapper .search-icon { position: absolute; left: 20px; top: 50%; transform: translateY(-50%); color: #999; font-size: 20px; }

        .search-input-wrapper input { width: 100%; padding: 18px 20px 18px 55px; border: 2px solid #e0e0e0; border-radius: 50px; font-size: 16px; transition: all 0.3s ease; outline: none; }

        .search-input-wrapper input:focus { border-color: #667eea; box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1); }

        .search-suggestions h3 { margin: 0 0 15px 0; color: #666; font-size: 16px; font-weight: 600; }

        .suggestion-tags { display: flex; flex-wrap: wrap; gap: 10px; }

        .suggestion-tags .tag { padding: 10px 20px; background: #f5f5f5; border-radius: 25px; text-decoration: none; color: #333; font-size: 14px; transition: all 0.3s ease; }

        .suggestion-tags .tag:hover { background: #667eea; color: white; transform: translateY(-2px); }

        .bottom-header { background: linear-gradient(135deg, #53D1A2, #0B7CB2, #064972); position: sticky; top: 0; z-index: 3000; padding: 0px 0; box-shadow: var(--shadow-md); }

        .main-menu__list { display: flex; justify-content: space-evenly; gap: 0; list-style: none; padding: 0; margin: 0; flex-wrap: wrap; align-items: center; }

        .main-menu__list > li { position: relative; flex: 1; text-align: center; }

        .main-menu__list li a { font-size: 14px; font-weight: 600; color: var(--white); padding: 4px 5px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }

        .dropdown { background: none; border: none; }

        .dropdown-menu { 
          display: none; 
          position: absolute; 
          background: var(--white); 
          border-radius: 14px; 
          box-shadow: var(--shadow-lg); 
          min-width: 260px; 
          width: max-content; 
          padding: 8px 0; 
          top: 100%; 
          left: 0; 
          right: auto; 
          margin: 0; 
          transform: translateY(10px); 
          opacity: 0; 
          visibility: hidden; 
          transition: all 0.3s ease; 
          border: 1px solid rgba(31,6,255,0.08); 
          z-index: 40; 
        }

        .dropdown:hover > .dropdown-menu { 
          display: block; 
          opacity: 1; 
          visibility: visible; 
          transform: translateY(0); 
        }

        .dropdown-menu li { 
          list-style: none; 
          position: relative;
        }

        .dropdown-menu li a { 
          padding: 12px 18px; 
          display: flex; 
          gap: 10px; 
          align-items: center; 
          color: var(--dark); 
          font-size: 14px; 
          text-decoration: none; 
          border-radius: 8px; 
          transition: all 0.3s ease; 
          position: relative; 
          text-transform: none; 
        }

        .dropdown-menu li a::before { 
          content: ''; 
          position: absolute; 
          left: 0; 
          top: 50%; 
          width: 0; 
          height: 2px; 
          background: var(--primary-blue); 
          transform: translateY(-50%); 
          transition: width 0.3s ease; 
        }

        .dropdown-menu li a:hover::before { width: 4px; }

        .dropdown-menu li a:hover { 
          background: rgba(31,6,255,0.06); 
          padding-left: 24px; 
          color: var(--primary-blue); 
        }

        .dropdown-menu li a i { transition: transform 0.3s ease; }

        .dropdown-menu li a:hover i { transform: scale(1.2); }

        .dropdown-sub { position: relative; }

        .dropdown-sub .dropdown-submenu { 
          display: none !important;
          position: absolute; 
          top: 0; 
          left: 95%; 
          min-width: 280px;
          max-width: 320px;
          background: #fff; 
          border-radius: 10px; 
          box-shadow: var(--shadow-lg); 
          border: 1px solid rgba(31,6,255,0.06); 
          padding: 8px 0; 
          opacity: 0; 
          visibility: hidden; 
          transform: translateX(10px); 
          transition: all 0.3s ease; 
          z-index: 1000 !important;
          margin-left: 8px;
        }

        .dropdown-sub:hover > .dropdown-submenu { 
          display: block !important;
          opacity: 1 !important;
          visibility: visible !important;
          transform: translateX(0) !important;
        }

        .sub-arrow { 
          margin-left: auto; 
          font-size: 12px; 
        }

        .mobile-nav { position: fixed; inset: 0; z-index: 6000; pointer-events: none; transition: all .35s; }

        .mobile-nav .mobile-nav-inner { position: absolute; top: 0; right: -100%; width: 320px; max-width: 92%; height: 100%; background: #fff; box-shadow: 0 20px 60px rgba(0,0,0,0.3); transition: right .35s; pointer-events: auto; display: flex; flex-direction: column; }

        .mobile-nav.open .mobile-nav-inner { right: 0; }

        .mobile-top { display: flex; justify-content: space-between; align-items: center; padding: 18px; border-bottom: 1px solid rgba(0,0,0,0.06); }

        .mobile-logo img { height: 40px; }

        .mobile-close { background: none; border: 0; font-size: 28px; line-height: 1; cursor: pointer; }

        .mobile-menu { list-style: none; margin: 0; padding: 14px; overflow: auto; }

        .mobile-menu li { margin-bottom: 2px; }

        .mobile-menu a, .mobile-menu .m-toggle { 
          display: flex; 
          justify-content: space-between;
          align-items: center;
          padding: 14px 18px; 
          color: #333; 
          text-decoration: none; 
          border-radius: 8px; 
          font-size: 16px;
          font-weight: 500;
          width: 100%;
          background: transparent;
          border: 0;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .mobile-menu .m-toggle { font-weight: 600; }

        .mobile-menu a:hover, .mobile-menu .m-toggle:hover {
          background: rgba(0, 119, 204, 0.05);
          color: #0077cc;
        }

        .m-sub, .m-sub-sub { 
          max-height: 0; 
          overflow: hidden; 
          transition: max-height .3s cubic-bezier(0.4, 0, 0.2, 1); 
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .m-sub.open { max-height: 1000px; }

        .m-sub-sub.open { max-height: 800px; }

        .m-sub li a, .m-toggle-sub { 
          padding: 12px 18px 12px 32px; 
          font-size: 14px; 
          font-weight: 400; 
          color: #555; 
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          background: transparent;
          border: 0;
          text-align: left;
          cursor: pointer;
          text-decoration: none;
        }

        .m-toggle-sub { outline: none; }

        .m-sub li a:hover, .m-toggle-sub:hover { color: #0077cc; background: rgba(0, 119, 204, 0.03); }

        .m-sub-sub li a { padding-left: 48px; font-size: 13px; color: #777; }
        
        button:focus { outline: none; }

        @media (max-width: 992px) { 
          .header-search-box input { width: 120px; } 
          .mobile-hamburger { display: flex; } 
          .main-menu__list { display: none; } 
          .bottom-header { display: none; }
          .middle-header { padding: 10px 0 !important; width: 100% !important; }
          .middle-header__wrapper { flex-direction: row !important; justify-content: space-between !important; align-items: center !important; flex-wrap: nowrap !important; padding: 0 12px !important; width: 100% !important; }
          .middle-row { display: none; }
          .middle-left { margin-left: 0 !important; display: flex !important; align-items: center !important; }
        }

        .middle-right-actions {
          display: none;
          align-items: center;
          gap: 12px;
        }

        @media (max-width: 992px) {
          .middle-right-actions { display: flex; }
        }

        .mobile-hamburger {
          background: #0077cc;
          color: white;
          border: none;
          width: 45px;
          height: 45px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 119, 204, 0.2);
        }

        .middle-right-actions .header-search-box button {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          padding: 0;
          font-size: 20px;
          box-shadow: 0 4px 12px rgba(0, 119, 204, 0.2);
        }

        .mobile-nav-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 5999;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .mobile-nav-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav { position: fixed; inset: 0; z-index: 6000; pointer-events: none; transition: all .35s; }

        .mobile-nav.open { pointer-events: auto; }

        .mobile-nav .mobile-nav-inner { position: absolute; top: 0; right: -100%; width: 340px; max-width: 85%; height: 100%; background: #fff; box-shadow: -10px 0 30px rgba(0,0,0,0.1); transition: right .35s; pointer-events: auto; display: flex; flex-direction: column; z-index: 6001; }

        .mobile-nav.open .mobile-nav-inner { right: 0; }

        @media (max-width: 768px) { 
          .top-header__wrapper { flex-direction: column !important; gap: 6px !important; text-align: center !important; padding: 8px 5px !important; } 
          .top-header-links { 
            justify-content: center !important; 
            flex-wrap: wrap !important; 
            width: 100% !important; 
            padding: 2px 5px !important;
            gap: 8px !important;
          } 
          .top-header-links li a { font-size: 10px !important; padding: 3px 8px !important; background: rgba(255,255,255,0.1) !important; border-radius: 4px !important; white-space: nowrap !important; }
          .middle-header__wrapper { padding: 8px 10px !important; gap: 10px !important; } 
          .header-logo { height: 42px !important; width: auto !important; max-width: 130px !important; margin: 0 !important; } 
          .search-modal { padding: 30px 15px; width: 95%; top: 20px; } 
          .search-modal-content h2 { font-size: 20px; text-align: center; }
          .top-header__email { width: 100% !important; justify-content: center !important; display: flex !important; margin-top: 4px !important; }
          .top-header__email a { font-size: 11px !important; padding: 2px !important; }
        }

        .scrollable-dropdown { 
          max-height: 400px !important; 
          overflow-y: auto !important; 
          overflow-x: hidden !important; 
        }

        .scrollable-dropdown::-webkit-scrollbar { width: 8px; }

        .scrollable-dropdown::-webkit-scrollbar-track { 
          background: #f1f1f1; 
          border-radius: 10px; 
          margin: 8px 0; 
        }

        .scrollable-dropdown::-webkit-scrollbar-thumb { 
          background: linear-gradient(135deg, #667eea, #764ba2); 
          border-radius: 10px; 
          transition: background 0.3s ease; 
        }

        .scrollable-dropdown::-webkit-scrollbar-thumb:hover { 
          background: linear-gradient(135deg, #764ba2, #667eea); 
        }

        .scrollable-dropdown { 
          scrollbar-width: thin; 
          scrollbar-color: #667eea #f1f1f1; 
        }

        @keyframes fadeInUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

        .info-card, .main-menu__list li { animation: fadeInUp .6s ease forwards; }

        @keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
      `}</style>
    </>
  );
};

export default Header;