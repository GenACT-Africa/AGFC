import React, { useState } from 'react';
import Logo from '../assets/Logo.png';  // Import the logo

function Header() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMessage = () => {
    setIsMessageOpen(true);
  };

  const closeMessage = () => {
    setIsMessageOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-green-800 text-white py-6 shadow-md"> {/* Changed bg-green-600 to bg-green-800 */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <div className="flex items-center">
          <img src={Logo} alt="AGFC 2026" className="h-12 mr-4" />
          <div className="text-2xl font-bold">AGFC 2026</div>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="hover:text-gray-300">About</a>
          <a href="#agenda" className="hover:text-gray-300">Agenda</a>
          <a href="#partners" className="hover:text-gray-300">Partners</a>
          <a href="#sponsorship" className="hover:text-gray-300">Sponsorship</a>
          <a href="#contact" className="hover:text-gray-300">Contact Us</a>
        </nav>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-white" 
          onClick={toggleMobileMenu}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>

        {/* CTA Button */}
        <button
          onClick={openMessage}
          className="bg-white text-green-600 py-2 px-6 rounded-full hover:bg-gray-200 transition duration-300"
        >
          Register Now
        </button>
      </div>

      {/* Pop-up Message */}
      {isMessageOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50"
          onClick={closeMessage}  // Close message if clicked outside
        >
          <div
            className="bg-white p-8 rounded-lg max-w-lg w-full"
            onClick={(e) => e.stopPropagation()} // Prevent it from closing when clicking inside
          >
            <button
              onClick={closeMessage}
              className="absolute top-4 right-4 text-gray-500"
            >
              &times; {/* Close Icon */}
            </button>
            <h2 className="text-3xl font-semibold text-center mb-6">Registration Opening Soon</h2>
            <p className="text-center text-lg text-black">
              Stay tuned for more details on registration.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-green-800 text-white py-4 space-y-4">
          <a href="#about" className="block text-center">About</a>
          <a href="#agenda" className="block text-center">Agenda</a>
          <a href="#partners" className="block text-center">Partners</a>
          <a href="#sponsorship" className="block text-center">Sponsorship</a>
          <a href="#contact" className="block text-center">Contact Us</a>
        </div>
      )}
    </header>
  );
}

export default Header;