// src/components/About.js
import React from 'react';

function About() {
  return (
    <section id="about" className="bg-white text-gray-800 text-center py-20 px-6">
      <h2 className="text-4xl font-semibold mb-8">About the Conference</h2>
      <p className="text-lg mb-8">
        The AMCOS Green Financing Conference aims to bridge the gap in accessing green finance for cooperatives in Tanzania. Our focus is to empower cooperatives to access climate finance, adopt sustainable practices, and improve resilience against climate and market risks.
      </p>

      {/* Conference Goal */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-green-600 mb-4">AGFC2026 Goal</h3>
        <p className="text-lg text-gray-700">
          The goal of the conference is to unlock green and climate-smart finance for AMCOS and farmer organisations, empowering them to access climate finance, adopt sustainable practices, and improve resilience against climate and market risks.
        </p>
      </div>

      {/* Objectives Section */}
      <h3 className="text-2xl font-semibold text-green-600 mb-6">Objectives</h3>

      {/* Objectives Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Shared Understanding */}
        <div className="text-left p-6 bg-white shadow-lg rounded-lg">
          <div className="text-2xl font-semibold text-green-600 mb-4">Shared Understanding</div>
          <p className="text-gray-700 text-sm">
            Deepen participants’ understanding of what green and climate-smart finance means in the Tanzanian cooperative context, including available financing facilities such as CRDB–GCF, AGRA–GCF/RE-GAIN, and others.
          </p>
        </div>

        {/* AMCOS Capacity */}
        <div className="text-left p-6 bg-white shadow-lg rounded-lg">
          <div className="text-2xl font-semibold text-green-600 mb-4">AMCOS Capacity</div>
          <p className="text-gray-700 text-sm">
            Equip AMCOS and farmer organisations with practical skills and tools in governance, financial management, ESG/climate risk management, and climate-smart business planning.
          </p>
        </div>

        {/* Co-create Products */}
        <div className="text-left p-6 bg-white shadow-lg rounded-lg">
          <div className="text-2xl font-semibold text-green-600 mb-4">Co-create Products</div>
          <p className="text-gray-700 text-sm">
            Provide a structured platform for cooperatives, banks, MFIs, and climate finance facilities to discuss risks and needs and co-design green financial products tailored to cooperative realities.
          </p>
        </div>

        {/* Regional Learning */}
        <div className="text-left p-6 bg-white shadow-lg rounded-lg">
          <div className="text-2xl font-semibold text-green-600 mb-4">Regional Learning</div>
          <p className="text-gray-700 text-sm">
            Design a regional capacity-building roadmap for ongoing support, including coaching, pipeline development, and pilot transactions.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;