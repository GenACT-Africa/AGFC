// src/components/Agenda.js
import React from 'react';
import { FaCalendarAlt, FaTools, FaHandHoldingHeart, FaGlobeAmericas } from 'react-icons/fa'; // Icons for each section

function Agenda() {
  return (
    <section id="agenda" className="bg-gray-100 text-gray-800 text-center py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold mb-8">Agenda</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Shared Understanding */}
          <div className="text-center">
            <FaCalendarAlt className="text-4xl text-green-600 mb-4 mx-auto" />
            <h3 className="font-semibold">Shared Understanding</h3>
            <ul className="text-gray-600 text-sm">
              <li>Opening Keynote</li>
              <li>Plenary Sessions</li>
              <li>Panel Discussions</li>
              <li>Farmer and AMCOS stories</li>
            </ul>
          </div>

          {/* AMCOS Capacity */}
          <div className="text-center">
            <FaTools className="text-4xl text-green-600 mb-4 mx-auto" />
            <h3 className="font-semibold">AMCOS Capacity</h3>
            <ul className="text-gray-600 text-sm">
              <li>Training Clinic</li>
              <li>Hands-on Exercise</li>
              <li>Practical Sessions</li>
              <li>Peer Exchange Roundtables</li>
            </ul>
          </div>

          {/* Co-create Products */}
          <div className="text-center">
            <FaHandHoldingHeart className="text-4xl text-green-600 mb-4 mx-auto" />
            <h3 className="font-semibold">Co-create Products</h3>
            <ul className="text-gray-600 text-sm">
              <li>Financial Inclusion Showcase</li>
              <li>Reverse Pitch</li>
              <li>Product Design Labs</li>
              <li>Matchmaking Sessions</li>
            </ul>
          </div>

          {/* Regional Learning */}
          <div className="text-center">
            <FaGlobeAmericas className="text-4xl text-green-600 mb-4 mx-auto" />
            <h3 className="font-semibold">Regional Learning</h3>
            <ul className="text-gray-600 text-sm">
              <li>Designing capacity building roadmap</li>
              <li>Action Planning Workshop</li>
              <li>MEL Session</li>
              <li>Closing Dialogue</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Agenda;