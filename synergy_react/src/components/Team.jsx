import React from "react";

const teamMembers = [
  {
    name: "Dr. Sagar Pithiya",
    title: "Anaesthesia",
    img: "/src/assets/Synergy Doctors/Dr Sagar Pithiya - R.jpg",
  },
  {
    name: "Dr. Udhav Nayak",
    title: "Anaesthesia",
    img: "/src/assets/Synergy Doctors/Dr Udhav Nayak - R.jpg",
  },
  {
    name: "Dr. Romil Kotecha",
    title: "Anaesthesia",
    img: "/src/assets/Synergy Doctors/Dr Romil kotecha - R.jpg",
  },
  {
    name: "Dr. Kinjal Bhatt",
    title: "Cardiology",
    img: "/src/assets/Synergy Doctors/Dr Kinjal Bhatt - R.jpg",
  },
  {
    name: "Dr. Nilesh Makadia",
    title: "Cardiology",
    img: "/src/assets/Synergy Doctors/Dr Nilesh Makadia - R.jpg",
  },
  {
    name: "Dr. Shrenik Doshi",
    title: "Cardiology",
    img: "/src/assets/Synergy Doctors/Dr Shrenik Doshi  -R.jpg",
  },
  {
    name: "Dr. Tejas Pandya",
    title: "Cardiology",
    img: "/src/assets/Synergy Doctors/Dr Tejas Pandya - R.jpg",
  },
  {
    name: "Dr. Vishal Poptani",
    title: "Cardiology",
    img: "/src/assets/Synergy Doctors/Dr Vishal poptani - R.jpg",
  },
  {
    name: "Dr. Divyesh Rathod",
    title: "Cardiothoracic & Vascular Surgery",
    img: "/src/assets/Synergy Doctors/Dr Divyesh Rathod - R.jpg",
  },
  {
    name: "Dr. Madhav Upadhyay",
    title: "Cardiothoracic & Vascular Surgery",
    img: "/src/assets/Synergy Doctors/Dr Madhav Upadhyay - R.jpg",
  },
  {
    name: "Dr. Jayesh Dobariya",
    title: "Critical Care & Pulmonology",
    img: "/src/assets/Synergy Doctors/Dr Jayesh Dobariya - R.jpg",
  },
  {
    name: "Dr. Milan Mashru",
    title: "Critical Care & Pulmonology",
    img: "/src/assets/Synergy Doctors/Dr Milap Mashru - R.jpg",
  },
  {
    name: "Dr. Karan Vachhani",
    title: "Gastroenterology",
    img: "/src/assets/Synergy Doctors/Dr. Karan Vachhani - R 1.jpg",
  },
  {
    name: "Dr. Rajan Jagad",
    title: "Gastrosurgery",
    img: "/src/assets/Synergy Doctors/Dr Rajan Jagad - R.jpg",
  },
  {
    name: "Dr. Jaydeep Mangrolia",
    title: "General Surgery",
    img: "/src/assets/Synergy Doctors/Dr. Jaydeep Mangrolia - R 1.jpg",
  },
  {
    name: "Dr. Niyati Bhalani",
    title: "Nephrology",
    img: "/src/assets/Synergy Doctors/Dr Niyati bhalani - R.jpg",
  },
  {
    name: "Dr. Dinesh Gajera",
    title: "Neuro Surgeons",
    img: "/src/assets/Synergy Doctors/Dr Dinesh Gajera - R.jpg",
  },
  {
    name: "Dr. Harsh Shah",
    title: "Neuro Surgeons",
    img: "/src/assets/Synergy Doctors/Dr Harsh Shah - R.jpg",
  },
  {
    name: "Dr. Sanjay Teelala",
    title: "Neuro Surgeons",
    img: "/src/assets/Synergy Doctors/Dr Sanjay Teelala - R.jpg",
  },
  {
    name: "Dr. Hiral Halani",
    title: "Heart Specialist",
    img: "/src/assets/Synergy Doctors/Dr HIral Halani - R.jpg",
  },
  {
    name: "Dr. Kalpesh Sanaria",
    title: "Neurology",
    img: "/src/assets/Synergy Doctors/Dr Kalpesh Sanaria - R.jpg",
  },
  {
    name: "Dr. Shweta Tilara",
    title: "Oncology",
    img: "/src/assets/Synergy Doctors/Dr Shweta Tilara - R.jpg",
  },
  {
    name: "Dr. Narsi Vekariya",
    title: "Orthopaedic Surgeons",
    img: "/src/assets/Synergy Doctors/Dr Narsi Vekariya - R.jpg",
  },
  {
    name: "Dr. Paresh Pandya",
    title: "Orthopaedic Surgeons",
    img: "/src/assets/Synergy Doctors/Dr. Paresh Pandya - R.jpg",
  },
  {
    name: "Dr. Dharmil Doshi",
    title: "Plastic Surgery",
    img: "/src/assets/Synergy Doctors/Dr Dharmil Doshi - R.jpg",
  },
  {
    name: "Dr. Bansi Parejiya",
    title: "Rheumatologist and Clinical Immunology",
    img: "/src/assets/Synergy Doctors/Dr Bansi Parejiya - R.jpg",
  },
  {
    name: "Dr. Krunal Kundadia",
    title: "Urology and Andrology",
    img: "/src/assets/Synergy Doctors/Dr Krunal Kundadia - R.jpg",
  },
];

const Team = () => {
  return (
    <section className="team-one py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h6 className="text-base font-semibold text-blue-800 mb-2">
            <span className="mr-2">💉</span>Our Team Member
          </h6>
          <h3 className="text-3xl font-bold">
            Trust in Health Caring Every Step Heal with Heart
          </h3>
        </div>
        <div className="flex flex-wrap -mx-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="team-one__single w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-4 mb-8"
            >
              <div className="team-one__img-box relative p-4 flex justify-center">
                <div className="team-one__img relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={member.img}
                    alt={member.name}
                  />
                </div>
              </div>
              <div className="team-one__content text-center px-4 pb-6">
                <h3 className="team-one__title text-xl font-bold mb-1">
                  <a href="doctor-details.html">{member.name}</a>
                </h3>
                <p className="team-one__sub-title text-sm text-gray-600 mb-3 uppercase">
                  {member.title}
                </p>
                <div className="team-one__social flex justify-center gap-3">
                  <a href="doctor-details.html"><i className="icon-facebook"></i></a>
                  <a href="doctor-details.html"><i className="icon-twitter"></i></a>
                  <a href="doctor-details.html"><i className="icon-instagram"></i></a>
                  <a href="doctor-details.html"><i className="icon-pinterest"></i></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======= Team One CSS ======= */}
      <style>{`
        /*==============================================
        Team One - Enhanced Premium Version
        ===============================================*/
        .team-one__single {
          position: relative;
          display: block;
          text-align: center;
          border: 2px solid #e5e7eb; /* gray-200 */
          padding: 28px 34px 38px;
          border-top-left-radius: 150px;
          border-top-right-radius: 150px;
          margin-bottom: 30px;
          overflow: hidden;
          transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          animation: pulse 2s ease-in-out infinite;
        }
        .team-one__single:hover {
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          transform: translateY(-5px);
        }
        .team-one__single::before {
          content: "";
          position: absolute;
          top:0; left:0; right:0; bottom:0;
          background: linear-gradient(135deg, #1a73e8 0%, #0f3d91 100%);
          opacity:0;
          transform: translateY(200px) scale(0.95);
          transition: all 0.7s cubic-bezier(0.4,0,0.2,1);
          z-index:-1;
        }
        .team-one__single:hover::before {
          opacity:1;
          transform: translateY(0) scale(1);
        }
        .team-one__single::after {
          content:"";
          position:absolute; top:-50%; left:-50%;
          width:200%; height:200%;
          background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
          transform: rotate(45deg) translateX(-100%);
          transition: transform 0.8s ease;
          pointer-events:none;
          z-index:10;
        }
        .team-one__single:hover::after {
          transform: rotate(45deg) translateX(100%);
        }
        .team-one__img-box {
          position: relative;
          display: block;
          padding:5px;
        }
        .team-one__img-box::before {
          content:"";
          position:absolute;
          inset:0;
          border-radius:50%;
          padding:3px;
          background: linear-gradient(135deg,#000,transparent,#000);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity:0;
          transition: opacity 0.5s ease;
        }
        .team-one__single:hover .team-one__img-box::before {
          opacity:1;
          animation: rotate 3s linear infinite;
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .team-one__img img {
          width:100%;
          border-radius:50%;
          transition: all 500ms cubic-bezier(0.4,0,0.2,1);
          filter: grayscale(0%) brightness(1);
        }
        .team-one__single:hover .team-one__img img {
          transform: scale(1.08) rotate(2deg);
          filter: grayscale(0%) brightness(1.1);
        }
        .team-one__title a {
          color:#111;
          position: relative;
          display:inline-block;
          transition: all 0.3s ease;
        }
        .team-one__title a::after {
          content:"";
          position:absolute;
          bottom:-2px;
          left:50%;
          width:0;
          height:2px;
          background:#fff;
          transform:translateX(-50%);
          transition: width 0.3s ease;
        }
        .team-one__single:hover .team-one__title a {
          color:#fff;
          transform: translateY(-2px);
        }
        .team-one__single:hover .team-one__title a::after {
          width:100%;
        }
        .team-one__sub-title {
          margin:8px 0 20px;
          letter-spacing:0.5px;
          font-size:14px;
          text-transform:uppercase;
          opacity:0.8;
          transition: all 0.5s ease;
        }
        .team-one__single:hover .team-one__sub-title {
          color:#fff;
          opacity:1;
          letter-spacing:1px;
        }
        .team-one__social a {
          position: relative;
          display:flex;
          align-items:center;
          justify-content:center;
          width:35px;
          height:35px;
          border:1px solid #e5e7eb;
          border-radius:50%;
          color:#6b7280;
          font-size:14px;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }
        .team-one__single:hover .team-one__social a {
          border:1px solid #fff;
          color:#fff;
          transform: translateY(-3px);
        }
        .team-one__social a:hover {
          background:#fff;
          color:#1a73e8 !important;
          transform: translateY(-5px) scale(1.1) !important;
          box-shadow:0 5px 15px rgba(255,255,255,0.3);
        }
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @media (max-width:768px) {
          .team-one__single { padding:20px 25px 30px; }
          .team-one__title { font-size:20px; line-height:28px; }
        }
      `}</style>
    </section>
  );
};

export default Team;
