import React, { useState } from "react";
import DoctorList from "./components/DoctorList";
import DoctorProfile from "./components/DoctorProfile";
import BookAppointment from "./components/BookAppointment";
import Navbar from "./components/Navbar";
import BookedList from "./components/BookedList";
import "./index.css";

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [booking, setBooking] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [page, setPage] = useState("home");
  const [booked, setBooked] = useState([]);

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setBooking(false);
    setConfirmation(null);
    setPage("home");
  };

  const handleBack = () => {
    if (booking) setBooking(false);
    else setSelectedDoctor(null);
    setConfirmation(null);
  };

  const handleBook = () => {
    setBooking(true);
    setConfirmation(null);
  };


  const handleConfirm = (form) => {
    const newBooking = { ...form, doctor: selectedDoctor };
    setConfirmation(newBooking);
    setBooked((prev) => [...prev, newBooking]);
    setBooking(false);
    setTimeout(() => {
      window.alert('Appointment successfully booked!');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onNavigate={setPage} currentPage={page} />
      {page === "home" && !selectedDoctor && !booking && !confirmation && (
        <DoctorList onSelectDoctor={handleSelectDoctor} />
      )}
      {page === "home" && selectedDoctor && !booking && !confirmation && (
        <DoctorProfile
          doctor={selectedDoctor}
          onBack={handleBack}
          onBook={handleBook}
        />
      )}
      {page === "home" && selectedDoctor && booking && (
        <BookAppointment
          doctor={selectedDoctor}
          onBack={handleBack}
          onConfirm={handleConfirm}
        />
      )}
      {page === "home" && confirmation && (
        <div className="max-w-md mx-auto p-4 mt-10 bg-white rounded shadow text-center">
          <h2 className="text-xl font-bold mb-2 text-green-600">Appointment Confirmed!</h2>
          <p className="mb-2">Thank you, {confirmation.name}.</p>
          <p className="mb-2">Your appointment with <b>{confirmation.doctor.name}</b> is booked for:</p>
          <p className="font-semibold">{new Date(confirmation.datetime).toLocaleString()}</p>
          <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => { setSelectedDoctor(null); setConfirmation(null); }}>Book Another</button>
        </div>
      )}
      {page === "booked" && (
        <BookedList booked={booked} />
      )}
      {page === "about" && (
        <div className="max-w-xl mx-auto p-8 bg-white rounded shadow mt-10 text-center">
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <p>This is a demo Healthcare Appointment Booking app built with React.</p>
        </div>
      )}
      {page === "contact" && (
        <div className="max-w-xl mx-auto p-8 bg-white rounded shadow mt-10 text-center">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p>Contact us at <a href="mailto:info@healthcare.com">info@healthcare.com</a></p>
        </div>
      )}
    </div>
  );
}

export default App;
