import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import AdminAppointmentsPage from "./pages/AdminAppointmentsPage";

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookAppointmentPage />} />
          <Route path="/admin/appointments" element={<AdminAppointmentsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
