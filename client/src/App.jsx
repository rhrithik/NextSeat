import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import BookingConfirmation from './pages/BookingConfirmation';
import './App.css';
import bgImage from './assets/bg.png';
import NavBar from './components/NavBar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <NavBar />
      <div className='bg-white'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
