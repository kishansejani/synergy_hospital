import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import headerImg from "../assets/images/banners/testimonial.png";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/BMWreport/api_bmw_reports`;

const BMWReport = () => {
  const [filter, setFilter] = useState("monthly");
  const [reports, setReports] = useState({ monthly: [], annually: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setReports(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const openPDF = (pdf) => {
    window.open(pdf, "_blank");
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
            background: linear-gradient(90deg, #064972, #064972, #064972);
            color: #ffffffff;  
            padding-left: 20px;
            padding-right: 20px;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
            color: var(--careon-black);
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
            color: var(--careon-black);
          }

          .thm-breadcrumb li a {
            font-weight: 600;
            color: var(--careon-black);
          }
        `}</style>
       
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>BMW Reports</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / BMW Reports</a></li>
          </ul>
        </div>
      </section>

      <style>
        {`
          .report-section {
            padding: 80px 0;
            max-width: 1400px;
            margin: 0 auto;
            background: linear-gradient(135deg, #0a0f1f, #081019);
            color: #fff;
            position: relative;
            overflow: hidden;
          }

          .report-section::before {
            content: "";
            position: absolute;
            width: 300px;
            height: 300px;
            background: rgba(0, 255, 255, 0.15);
            filter: blur(100px);
            top: -50px;
            left: -50px;
            animation: floatGlow 6s infinite alternate ease-in-out;
          }

          @keyframes floatGlow {
            from { transform: translateY(0); }
            to { transform: translateY(40px); }
          }

          .title {
            text-align: center;
            font-size: 38px;
            font-weight: 700;
            margin-bottom: 40px;
            letter-spacing: 1px;
            color: antiquewhite;
          }

          .table-wrapper {
            display: flex;
            justify-content: center;
            margin: auto;
            width: 100%;
          }

          .report-table {
            width: 70%;
            margin: auto;
            border-collapse: collapse;
            background: rgba(255, 255, 255, 0.06);
            backdrop-filter: blur(12px);
            border-radius: 15px;
            overflow: hidden;
          }

          .report-table th {
            background: rgba(0, 255, 255, 0.15);
            padding: 14px;
            text-align: left;
            font-size: 18px;
          }

          .report-table td {
            padding: 14px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          .filter-buttons {
            text-align: center;
            margin-bottom: 30px;
          }

          .filter-btn {
            background: transparent;
            border: 2px solid #00c6d6;
            padding: 12px 28px;
            margin: 0 10px;
            border-radius: 30px;
            color: #00eaff;
            cursor: pointer;
            transition: 0.3s ease;
            font-size: 16px;
          }

          .filter-btn:hover,
          .filter-btn.active {
            background: #00eaff;
            color: #000;
            box-shadow: 0 0 18px #00eaff;
          }

          .view-btn {
            color: #00eaff;
            font-weight: 600;
            background: none;
            border: none;
            cursor: pointer;
            font-size: 16px;
          }

          .view-btn:hover {
            color: #fff;
            text-shadow: 0 0 10px #00eaff;
          }

          .loading-spinner {
            text-align: center;
            padding: 60px;
            font-size: 20px;
            color: #00eaff;
          }

          .no-reports {
            text-align: center;
            padding: 60px;
            font-size: 18px;
            color: #ccc;
          }

          @media(max-width: 768px) {
            .report-table {
              width: 100%;
            }

            .table-wrapper {
              overflow-x: auto;
              padding: 0 10px;
            }

            .filter-btn {
              padding: 10px 20px;
              font-size: 14px;
              margin: 5px;
            }

            .title {
              font-size: 28px;
            }
            .page-header { height: 260px !important; }
            .page-header__bg { top: 70px !important; }
            .page-header__bottom { flex-direction: column; text-align: center; gap: 10px; padding: 15px 10px; }
            .page-header__bottom h3 { font-size: 24px; }
            .thm-breadcrumb li { font-size: 14px; }
          }
        `}
      </style>

      <section className="report-section">
        <div className="containeraza">
          <h2 className="title">BMW Reports</h2>

          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === "monthly" ? "active" : ""}`}
              onClick={() => setFilter("monthly")}
            >
              <i className="fa fa-calendar"></i> Monthly
            </button>

            <button
              className={`filter-btn ${filter === "annually" ? "active" : ""}`}
              onClick={() => setFilter("annually")}
            >
              <i className="fa fa-chart-line"></i> Annually
            </button>
          </div>

          {loading ? (
            <div className="loading-spinner">Loading BMW reports...</div>
          ) : (
            <div className="table-wrapper">
              {reports[filter] && reports[filter].length > 0 ? (
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Name</th>
                      <th>Report</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reports[filter].map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.name}</td>
                        <td>
                          <button
                            className="view-btn"
                            onClick={() => openPDF(item.doc_url)}
                          >
                            <i className="fa fa-eye"></i> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="no-reports">No {filter} reports found</div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BMWReport;