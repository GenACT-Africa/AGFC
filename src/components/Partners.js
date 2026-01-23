// src/components/Partners.js
import React from 'react';

function Partners() {
  return (
    <section id="partners" className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-8">Our Partners</h2>

        {/* Partners Description */}
        <p className="text-lg mb-8">
          This conference is being hosted by the government of Tanzania, under the Ministry of Agriculture through the Tanzania Cooperative Development Commission (TCDC), in collaboration with Abila Communications LTD.
        </p>

        {/* Partner Logos */}
        <div className="flex justify-center gap-12">
          <div className="flex flex-col items-center">
            <img src={require('../assets/Kilimo.png')} alt="Ministry of Agriculture" className="h-24 object-contain mb-4" />
            <p className="text-sm">Ministry of Agriculture</p>
          </div>
          <div className="flex flex-col items-center">
            <img src={require('../assets/TCDC.png')} alt="TCDC" className="h-24 object-contain mb-4" />
            <p className="text-sm">Tanzania Cooperative Development Commission</p>
          </div>
          <div className="flex flex-col items-center">
            <img src={require('../assets/Abila.png')} alt="Rotai Company" className="h-24 object-contain mb-4" />
            <p className="text-sm">Abila Communications LTD</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Partners;