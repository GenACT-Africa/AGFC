// src/components/SponsorshipPackage.js
import React from 'react';

function SponsorshipPackage() {
  return (
    <section id="sponsorship" className="bg-green-800 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-8">Sponsorship Package</h2>

        {/* Table for Sponsorship Packages */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-lg text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3 px-4 bg-green-700">PACKAGE</th>
                <th className="py-3 px-4 bg-green-700">AMOUNT (USD)</th>
                <th className="py-3 px-4 bg-green-700">BENEFITS</th>
              </tr>
            </thead>
            <tbody>
              {/* Platinum Row */}
              <tr className="border-b">
                <td className="py-3 px-4 text-green-200 font-bold">Platinum</td>
                <td className="py-3 px-4">30,000</td>
                <td className="py-3 px-4">
                  Event “presented by” status, keynote, largest booth, prime branding, media coverage + side meetings.
                </td>
              </tr>
              {/* Gold Row */}
              <tr className="border-b">
                <td className="py-3 px-4 text-green-200 font-bold">Gold</td>
                <td className="py-3 px-4">20,000 - 29,000</td>
                <td className="py-3 px-4">
                  Own a full track, strong branding, big booth, side meetings.
                </td>
              </tr>
              {/* Silver Row */}
              <tr className="border-b">
                <td className="py-3 px-4 text-green-200 font-bold">Silver</td>
                <td className="py-3 px-4">10,000 - 19,000</td>
                <td className="py-3 px-4">
                  Panel thought-leadership, exhibition booth, visible branding, guaranteed meetings.
                </td>
              </tr>
              {/* Grants & Co-Funding Row */}
              <tr>
                <td className="py-3 px-4 text-green-200 font-bold">Grants & Co-Funding</td>
                <td className="py-3 px-4">Financial / In-kind</td>
                <td className="py-3 px-4">
                  Government strategic partnership.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default SponsorshipPackage;