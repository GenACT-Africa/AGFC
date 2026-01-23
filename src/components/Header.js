import React, { useState } from "react";
import Logo from "../assets/Logo.png";

function Header() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMessage = () => setIsMessageOpen(true);
  const closeMessage = () => setIsMessageOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((v) => !v);

  return (
    <header className="bg-green-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3 md:py-6">
        {/* Logo + hashtag */}
        <div className="flex items-center min-w-0">
          <img
            src={Logo}
            alt="AGFC 2026"
            className="h-10 md:h-12 mr-3 md:mr-4"
          />
          {/* Hide on mobile */}
          <div className="hidden md:block text-2xl font-bold">#AGFC2026</div>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="hover:text-gray-300">
            About
          </a>
          <a href="#agenda" className="hover:text-gray-300">
            Agenda
          </a>
          <a href="#partners" className="hover:text-gray-300">
            Partners
          </a>
          <a href="#sponsorship" className="hover:text-gray-300">
            Sponsorship
          </a>
          <a href="#contact" className="hover:text-gray-300">
            Contact Us
          </a>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {/* CTA Button (desktop only to keep mobile header clean) */}
          <button
            onClick={openMessage}
            className="hidden md:inline-flex bg-white text-green-700 py-2 px-6 rounded-full hover:bg-gray-200 transition duration-300"
          >
            Register Now
          </button>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-white" onClick={toggleMobileMenu} aria-label="Open menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Pop-up Message */}
      {isMessageOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50 px-4"
          onClick={closeMessage}
        >
          <div
            className="relative bg-white p-8 rounded-lg max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeMessage}
              className="absolute top-3 right-4 text-gray-500 text-3xl leading-none"
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-3xl font-semibold text-center mb-6 text-black">
              Registration Opening Soon
            </h2>
            <p className="text-center text-lg text-black">
              Stay tuned for more details on registration.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-green-800 text-white py-4 space-y-3 px-4">
          {/* CTA moved into menu for mobile */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              openMessage();
            }}
            className="w-full bg-white text-green-700 py-2 px-6 rounded-full hover:bg-gray-200 transition duration-300"
          >
            Register Now
          </button>

          <a href="#about" className="block text-center" onClick={() => setIsMobileMenuOpen(false)}>
            About
          </a>
          <a href="#agenda" className="block text-center" onClick={() => setIsMobileMenuOpen(false)}>
            Agenda
          </a>
          <a href="#partners" className="block text-center" onClick={() => setIsMobileMenuOpen(false)}>
            Partners
          </a>
          <a
            href="#sponsorship"
            className="block text-center"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Sponsorship
          </a>
          <a href="#contact" className="block text-center" onClick={() => setIsMobileMenuOpen(false)}>
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}

export default Header;