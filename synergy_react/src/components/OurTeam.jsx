import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/banners/clinical-excellence.jpg";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Doctor/api_doctors`;

const OurTeam = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setDoctors(data.data);
        }
      })
      .catch((err) => console.error("Doctor API Error:", err));
  }, []);


  const categoryFilteredDoctors = selectedCategory === "All"
    ? doctors
    : doctors.filter(doc => (doc.category || "Others") === selectedCategory);


  const filteredDoctors = categoryFilteredDoctors.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const groupedDoctors = filteredDoctors.reduce((acc, doc) => {
    const key = doc.category || "Others";
    if (!acc[key]) acc[key] = [];


    const exists = acc[key].find(d => d.id === doc.id);
    if (!exists) {
      acc[key].push(doc);
    }

    return acc;
  }, {});


  Object.keys(groupedDoctors).forEach(category => {
    groupedDoctors[category].sort((a, b) => {
      if (a.sequence && b.sequence) {
        return a.sequence - b.sequence;
      }
      if (a.id && b.id) {
        return a.id - b.id;
      }
      return a.name.localeCompare(b.name);
    });
  });


  const categories = [...new Set(doctors.map(doc => doc.category || "Others"))].sort((a, b) => {
    return a.localeCompare(b);
  });

  const sortedCategories = categories;

  const handleDoctorClick = (doctorId) => {
    navigate(`/doctor/${doctorId}`);
  };


  const getGridClass = (count) => {
    if (count <= 3) {
      return "doctors-grid center-small";
    } else if (count === 5) {
      return "doctors-grid five-doctors";
    } else if (count === 6) {
      return "doctors-grid six-doctors";
    } else if (count === 7) {
      return "doctors-grid center-small";
    } else if (count === 8) {
      return "doctors-grid eight-doctors";
    } else {
      return "doctors-grid";
    }
  };
  return (
    <div style={{ overflowX: "hidden", width: "100%" }}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .category-filter {
          background: #fff;
          padding: 30px 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          margin-bottom: 40px;
          position: sticky;
          top: 80px;
          z-index: 100;
        }

        .filter-search-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .filter-group,
        .search-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .filter-label,
        .search-label {
          font-size: 18px;
          font-weight: 600;
          color: #1a365d;
        }

        .dropdown-select,
        .search-input {
          width: 100%;
          padding: 12px 20px;
          font-size: 16px;
          border-radius: 10px;
          border: 2px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .dropdown-select:focus,
        .search-input:focus {
          outline: none;
          border-color: #00a3c8;
          box-shadow: 0 0 0 3px rgba(0, 163, 200, 0.1);
        }

        .dropdown-select {
          cursor: pointer;
          background: #fff;
        }

        .search-input {
          background: #fff;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .team-two {
          padding: 60px 0;
          background: #fafafa;
        }

        .containerac {
          padding: 14px;
        }

        .category-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .category-title {
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          color: #1a365d;
          position: relative;
        }

        .category-title::after {
          content: '';
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #00a3c8, #0077b6);
          display: block;
          margin: 10px auto 0;
          border-radius: 2px;
        }

        .doctors-grid.seven-doctors {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 30px;
}

.doctors-grid.seven-doctors > div:nth-child(-n+4) {
  grid-column: span 3;
}

.doctors-grid.seven-doctors > div:nth-child(5) {
  grid-column: 2 / 5;
}

.doctors-grid.seven-doctors > div:nth-child(6) {
  grid-column: 5 / 8;
}

.doctors-grid.seven-doctors > div:nth-child(7) {
  grid-column: 8 / 11;
}
 
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(260px, 1fr));
          gap: 40px;
          justify-content: center;
          max-width: 1400px;
          margin: 0 auto;
        }

         
        .doctors-grid.center-small {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 40px;
        }

        /* 5 doctors: 4 in first row, 1 centered in second */
        .doctors-grid.five-doctors {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.five-doctors .doctor-card:nth-child(5) {
          grid-column: 2 / 4;
          justify-self: center;
        }

        
        .doctors-grid.six-doctors {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.six-doctors .doctor-card:nth-child(1),
        .doctors-grid.six-doctors .doctor-card:nth-child(2),
        .doctors-grid.six-doctors .doctor-card:nth-child(3),
        .doctors-grid.six-doctors .doctor-card:nth-child(4) {
          flex: 0 0 calc(25% - 30px);
        }

        .doctors-grid.six-doctors .doctor-card:nth-child(5),
        .doctors-grid.six-doctors .doctor-card:nth-child(6) {
          flex: 0 0 calc(25% - 30px);
        }

     
        .doctors-grid.eight-doctors {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        
        .doctors-grid.eight-doctors .doctor-card:nth-child(-n+5) {
          flex: 0 0 calc(25% - 30px);
        }

         
        .doctors-grid.eight-doctors .doctor-card:nth-child(n+6) {
          flex: 0 0 calc(25% - 30px);
        }

        .doctor-card {
          background: #e8f4f8;
          border-radius: 20px;
          padding: 25px 20px;
          text-align: center;
          transition: all 0.4s ease;
          max-width: 300px;
          width: 100%;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .doctor-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0, 163, 200, 0.1), rgba(0, 119, 182, 0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }

        .doctor-card:hover::before {
          opacity: 1;
        }

        .doctor-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 163, 200, 0.15);
        }

        .doctor-card-image-wrapper {
          width: 220px;
          height: 220px;
          margin: 0 auto 20px;
          border-radius: 50%;
          overflow: hidden;
          border: 5px solid #fff;
          position: relative;
          z-index: 1;
        }

        .doctor-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 10%;
          transition: transform 0.5s ease;
          border: 3px solid #00a3c8;
          border-radius: 50%;
          padding: 1px;
          background: #fff;
        }

        .doctor-card:hover img {
          transform: scale(1.1);
        }

        .plus-icon {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 45px;
          height: 45px;
          background: #fff;
          border-radius: 50%;
        }

        .doctor-info {
          position: relative;
          z-index: 1;
        }

        .doctor-info h3 {
          font-size: 20px;
          color: #222 !important;
          margin-bottom: 6px;
          transition: color 0.3s ease;
          padding-bottom: 5px;
        }

        .doctor-card:hover .doctor-info h3 {
          color: #166fa1;
        }

        .doctor-specialty { 
          color: #64748b !important;
        font-size: 14px !important;
        line-height: 25px !important;
        transition: color 0.3s ease;
        font-weight: 500;
        padding-bottom: 10px;
        }

        .doctor-card:hover .doctor-specialty {
          color: #0077b6;
        }

        .doctor-info h3,
        .doctor-info p {
          margin: 5px 0;
        }
        
        .doctor-name {
          margin-bottom: 6px;
        }
        
        .doctor-qualification {
          margin-bottom: 6px;
          font-weight: 600;
            color: #222 !important;
            font-size: 13px !important;
            line-height: 25px !important;
        }
        
        .doctor-specialty {
          margin-bottom: 6px;
          font-size: 15px;
          color: #64748b;
        }
        .view-profile-btn
        {
            margin-right:10px;
        }
        .view-profile-btn, .book-appointment {
          margin-top: 15px;
          padding: 7px 12px;
          display: inline-block;
          border: none;
          border-radius: 5px; 
          font-size: 14px;
          cursor: pointer;
          opacity: 1;
          transform: translateY(10px);
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
          background: #166fa1;
          color: white;
          text-shadow: 0.5px 0px #fff;
          text-decoration: none;
        }
        
        
        .view-profile-btn:hover, .book-appointment:hover
        {
            background: #166fa1;
              color: #fff;
              text-shadow: 0.5px 0px #fff;
              box-shadow: 0 4px 7px #222;
        }
        

        .page-header {
          height: 440px;
          position: relative;
        }

        .page-header__bg {
          position: absolute;
          top: 100px;
          bottom: 0;
          left: 0;
          right: 0;
          background-size: cover;
          background-position: center;
        }

        .page-header__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #064972;
          color: #fff;
          padding: 15px 20px;
        }

        .no-results {
          text-align: center;
          padding: 60px 20px;
          color: #64748b;
          font-size: 18px;
        }

        .no-results-icon {
          font-size: 48px;
          margin-bottom: 20px;
          color: #cbd5e1;
        }

        @media (max-width: 1200px) {
          .doctors-grid {
            grid-template-columns: repeat(3, minmax(260px, 1fr));
          }

          .doctors-grid.five-doctors {
            grid-template-columns: repeat(3, 1fr);
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5) {
            grid-column: 2 / 3;
          }

          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: 0 0 calc(33.333% - 27px);
          }
        }

        @media (max-width: 900px) {
          .doctors-grid {
            grid-template-columns: repeat(2, minmax(260px, 1fr));
          }

          .doctors-grid.five-doctors {
            grid-template-columns: repeat(2, 1fr);
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5) {
            grid-column: 1 / 3;
          }

          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: 0 0 calc(50% - 20px);
          }
        }

        @media (max-width: 768px) {
          .page-header { height: 180px; margin-top: 140px !important; }
          .page-header__bg { top: 0 !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 8px; padding: 15px 20px; }
          .page-header__bottom h3 { font-size: 24px; }
          .filter-search-container {
            flex-direction: column;
            gap: 20px;
          }

          .filter-group,
          .search-group {
            width: 100%;
          }

          .doctors-grid,
          .doctors-grid.center-small,
          .doctors-grid.five-doctors,
          .doctors-grid.six-doctors,
          .doctors-grid.seven-doctors,
          .doctors-grid.eight-doctors {
            display: grid !important;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) !important;
            gap: 20px;
            justify-content: center;
          }

          .doctors-grid .doctor-card,
          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: none !important;
            max-width: 280px;
            margin: 0 auto;
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5),
          .doctors-grid.seven-doctors > div:nth-child(n) {
            grid-column: auto !important;
          }

          .doctor-card-image-wrapper {
            width: 160px;
            height: 160px;
            margin-bottom: 15px;
          }

          .category-title {
            font-size: 24px;
          }

          .view-profile-btn, .book-appointment {
            display: block;
            width: 100%;
            margin-right: 0 !important;
            margin-top: 10px;
            transform: none !important;
            text-align: center;
            box-sizing: border-box;
          }

          .category-filter {
            padding: 20px 15px;
          }
        }
      `}</style>

      <Header />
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
              text-align: center;
              gap: 8px;
              padding: 15px 20px;
              align-items: center;
            }
            .page-header__bottom h3 {
              font-size: 24px;
            }
            .thm-breadcrumb {
              display: flex;
              justify-content: center;
              align-items: center;
              flex-wrap: wrap;
              gap: 4px;
              margin-top: 0 !important;
            }
            .thm-breadcrumb li {
              font-size: 14px;
              margin-top: 0 !important;
            }
            .thm-breadcrumb li a {
              font-size: 14px;
              margin-top: 0 !important;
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
          <h3>Doctors</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / Doctors
            </li>
          </ul>
        </div>
      </section>

      <div className="category-filter">
        <div className="filter-search-container">
          <div className="filter-group">
            <label className="filter-label">Filter by Specialty:</label>
            <select
              className="dropdown-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Specialties</option>
              {sortedCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="search-group">
            <label className="search-label">Search by Doctor Name:</label>
            <input
              type="text"
              className="search-input"
              placeholder="Enter doctor name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="team-two">
        <div className="containerac">
          {Object.keys(groupedDoctors).length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No doctors found</h3>
              <p>Try adjusting your filters or search query</p>
            </div>
          ) : (
            sortedCategories
              .filter(category => groupedDoctors[category])
              .map((category) => {
                const doctorCount = groupedDoctors[category].length;
                const gridClass = getGridClass(doctorCount);

                return (
                  <div key={category}>
                    <div className="category-header">
                      <h2 className="category-title">{category}</h2>
                    </div>

                    <div className={gridClass}>
                      {groupedDoctors[category].map((doc) => (
                        <div
                          className="doctor-card"
                          key={`${doc.id}-${doc.category_id}`}
                          onClick={() => handleDoctorClick(doc.id)}
                        >
                          <div className="doctor-card-image-wrapper">
                            <img
                              src={doc.image_url}
                              alt={doc.name}
                              onError={(e) =>
                              (e.target.src =
                                "/assets/images/doctors/default-image.JPG")
                              }
                            />
                          </div>

                          <div className="doctor-info">
                            <h3>{doc.name}</h3>

                            <p className="doctor-qualification">
                              {doc.qualification}
                            </p>

                            <p className="doctor-specialty">
                              {doc.specialty}
                            </p>




                            <a className="view-profile-btn">
                              <span>View Profile</span>
                            </a>
                            <a href={`/appointment?doctor=${doc.id}`} className="book-appointment">
                              <span>Book Appointment</span>
                            </a>

                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurTeam;