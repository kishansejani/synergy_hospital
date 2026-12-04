import React from "react";

const TeamDetails = ({ id, doctor }) => {
  return (
    <section id={id} className="team-details py-10 bg-gray-100">
      <div className="container mx-auto px-4">
     
        <div className="team-details__top flex flex-col lg:flex-row gap-8">
          <div className="team-details__left lg:w-1/2">
            <div className="team-details__img relative">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full rounded-lg shadow-lg"
              />
              <div className="team-details__social absolute bottom-4 left-4 flex gap-2">
                {doctor.social.map((social, idx) => (
                  <a key={idx} href={social.link} target="_blank" rel="noreferrer">
                    <span className={social.icon}></span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="team-details__right lg:w-1/2">
            <h3 className="team-details__name text-2xl font-bold">{doctor.name}</h3>
            <p className="team-details__sub-title text-lg text-gray-600">{doctor.title}</p>

          
            <ul className="team-details__counter flex gap-6 mt-4">
              {doctor.counters.map((counter, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="icon text-3xl">{counter.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold">{counter.count}</h3>
                    <p className="text-gray-500">{counter.label}</p>
                  </div>
                </li>
              ))}
            </ul>

           
            <div className="team-details__biography mt-6">
              <h4 className="text-xl font-semibold mb-2">Biography</h4>
              <p className="text-gray-700">{doctor.biography}</p>
            </div>
          </div>
        </div>

        
        <div className="team-details__bottom mt-6">
          <ul className="flex flex-col gap-3 text-gray-700">
            <li>
              <p className="font-semibold">Speciality:</p>
              <span>{doctor.speciality}</span>
            </li>
            <li>
              <p className="font-semibold">Degrees:</p>
              <span>{doctor.degrees}</span>
            </li>
            <li>
              <p className="font-semibold">Working Days:</p>
              <span>
                {doctor.workingDays.map((day, idx) => (
                  <React.Fragment key={idx}>
                    {day}<br />
                  </React.Fragment>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TeamDetails;
