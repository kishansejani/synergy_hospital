import React, { useEffect, useState } from "react";
import axios from "axios";

const ManagementTeam = () => {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    axios
      .get(
        `${import.meta.env.VITE_SITE_URL}/admin_panel/Management/get_management_team`
      )
      .then((res) => setTeam(res.data))
      .catch((err) => console.error("API Error:", err));
  }, []);
 
  const decodeHtml = (html) => {
    return html.replace(/&nbsp;/g, " "); 
  };

  return (
    <>
      <style>{`
        .containerda {
          max-width: 1400px;
          margin: 0 auto;
          padding-left: 10px;
          padding-right: 10px;
        }

        .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
          display: inline-block;
        }

        .team-padding-bottom {
          padding-bottom: 60px;
        }

        .team-card {
          background: #fff;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: row;
        }

        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .team-card-image {
             width: auto;
    height: 98px;
          object-fit: cover;
          background: linear-gradient(135deg, #f0f9ff, #dbeafe);
        }

        .team-card-content {
          padding: 15px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .team-card-name {
          font-size: 16px;
          font-weight: 700;
          color: #064972;
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .team-card-desc {
          font-size: 13px;
          color: #64748b;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-title-heading {
          font-size: 36px;
          font-weight: 800;
          color: #064972;
          margin-bottom: 15px;
        }

        .section-title-underline {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #0d6efd, #14A2A3);
          margin: 0 auto;
          border-radius: 2px;
        }

        .no-team-message {
          text-align: center;
          font-size: 18px;
          color: #64748b;
          padding: 60px 20px;
        }

        @media (max-width: 768px) {
          .team-card {
            flex-direction: column;
          }

          .team-card-image {
            width: 100%;
            height: 180px;
            min-height: 180px;
          }

          .section-title-heading {
            font-size: 28px;
          }

          .team-card-content {
            padding: 15px;
          }

          .team-card-name {
            font-size: 15px;
          }

          .team-card-desc {
            font-size: 13px;
          }
        }
      `}</style>

      <section
        className="team-one py-5"
        style={{
          background: "linear-gradient(135deg, #f0f9ff, #dbeafe, #e0f2fe)",
        }}
      >
        <div className="containerda">
          <div className="section-title-box">
            <h6 className="section-subtitless">Our Management</h6>
            <h2 className="section-title-heading">
              Meet Our Management Team
            </h2>
            <div className="section-title-underline"></div>
          </div>

          <div className="row g-4">
            {team.length > 0 ? (
              team.map((item) => (
                <div className="col-lg-3 col-md-6 col-sm-6" key={item.id}>
                  <div className="team-card">
                    <img
                      src={item.image_url}
                      alt={decodeHtml(item.director_name)}
                      className="team-card-image"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
                      }}
                    />
                    <div className="team-card-content">
                      <h4 className="team-card-name">
                        {decodeHtml(item.director_name)}
                      </h4>
                      {item.description && (
                        <div className="team-card-desc">
                          {decodeHtml(
                            item.description.replace(/<[^>]*>/g, "")
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12">
                <p className="no-team-message">No team members found</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ManagementTeam;