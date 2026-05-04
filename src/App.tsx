import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import TourDetailsPage from './pages/TourDetailsPage';
import BookingPage from './pages/BookingPage';
import RentalPage from './pages/RentalPage';
import ContactPage from './pages/ContactPage';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-tropical-white">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destination/:id" element={<TourDetailsPage />} />
            <Route path="/book/:destId/:tourId" element={<BookingPage />} />
            <Route path="/rentals" element={<RentalPage />} />
            {/* Fallback routes */}
            <Route path="/tours" element={<DestinationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
