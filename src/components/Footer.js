// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="bg-green-600 text-white py-8">
      <div className="max-w-7xl mx-auto text-center">
        <p>&copy; 2026 AMCOS Green Financing Conference. All Rights Reserved.</p>
        <p>Contact: info@agfc2026.com</p>
        <div className="mt-4 space-x-8">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            Facebook
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            Twitter
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;