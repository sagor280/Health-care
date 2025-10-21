import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/doctor_view.css';

const AllDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/data/doctors.json')
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error('Failed to load doctors data:', err));
  }, []);

  const visibleDoctors = showAll ? doctors : doctors.slice(0, 6);

  const handleViewDetails = (doctor) => {
    navigate(`/doctors/${doctor.id}`, { state: { doctor } });
  };

  const getToday = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  };

  const today = getToday();

  const isAvailableToday = (doctor) => doctor.availability.days.includes(today);

  return (
    <div className="all-doctors">
      <h1>Meet Our Expert Doctors</h1>
      <div className="doctor-list">
        {visibleDoctors.map((doctor) => {
          const availableToday = isAvailableToday(doctor);

          return (
            <div className="doctor-card" key={doctor.id}>
              <img src={doctor.photo} alt={doctor.name} className="doctor-img" />
              <div className="top-info">
                <span className={`available ${availableToday ? 'available-today' : 'not-available'}`}>
                  {availableToday ? 'Available Today' : 'Not Available Today'}
                </span>
                <span className="experience">{doctor.experience}</span>
              </div>
              <h2 className="name">{doctor.name}</h2>
              <p className="degrees">{doctor.degrees}</p>

              <div className="availability-days">
                <h4>Available Days:</h4>
                <div className="day-buttons">
                  {doctor.availability.days.map((day) => (
                    <span key={day} className={`day-pill ${day === today ? 'today' : ''}`}>
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="dash-line" />
              <p className="reg">® Reg No: {doctor.regNo}</p>
              <button
                className={`details-btn ${!availableToday ? 'not-available-btn' : ''}`}
                onClick={() => handleViewDetails(doctor)}
              >
                {availableToday ? 'Book Appointment' : 'View Details'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="toggle-container">
        <button className="toggle-btn" onClick={() => setShowAll(!showAll)}>
          <span>{showAll ? 'View Less' : 'View All'}</span>
        </button>
      </div>
    </div>
  );
};

export default AllDoctors;
