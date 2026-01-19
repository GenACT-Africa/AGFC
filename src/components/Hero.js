import React, { useState, useEffect } from 'react';
import HeroImage from '../assets/Hero.png';  // Import the image

function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [isMessageOpen, setIsMessageOpen] = useState(false); // State to control message pop-up

  const calculateTimeLeft = () => {
    const eventDate = new Date('November 23, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const difference = eventDate - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    } else {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
  };

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const openMessage = () => {
    setIsMessageOpen(true); // Open the pop-up message
  };

  const closeMessage = () => {
    setIsMessageOpen(false); // Close the pop-up message
  };

  return (
    <section
      className="relative text-white py-20"
      style={{
        backgroundImage: `url(${HeroImage})`,  
        backgroundSize: 'cover',  
        backgroundPosition: 'center',  
        height: '100vh', // Ensure the background takes full screen height
        width: '100vw',  // Ensure the background takes full screen width
        marginTop: '0px', 
      }}
    >
      <div
        className="absolute inset-0 bg-black opacity-30"
        style={{ zIndex: -1 }}
      ></div>

      <div className="max-w-7xl mx-auto text-center flex flex-col justify-center items-center h-full">
        <h1 className="text-6xl font-bold mb-4" style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.8)' }}>
          AMCOS Green Financing Conference (AGFC) 2026
        </h1>

        <p className="text-2xl italic mb-6" style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.8)' }}>
          Unlocking Green and Climate-Smart Finance for Tanzanian Cooperatives
        </p>

        <p className="text-xl mb-8" style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.8)' }}>
          23rd - 27th November 2026 | Dodoma, Tanzania
        </p>

        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-4 mb-8 max-w-lg mx-auto">
          <div className="text-center">
            <p className="text-6xl font-semibold">{timeLeft.days}</p>
            <p className="text-lg">Days</p>
          </div>
          <div className="text-center">
            <p className="text-6xl font-semibold">{timeLeft.hours}</p>
            <p className="text-lg">Hours</p>
          </div>
          <div className="text-center">
            <p className="text-6xl font-semibold">{timeLeft.minutes}</p>
            <p className="text-lg">Minutes</p>
          </div>
          <div className="text-center">
            <p className="text-6xl font-semibold">{timeLeft.seconds}</p>
            <p className="text-lg">Seconds</p>
          </div>
        </div>

        {/* Register Button */}
        <button
          onClick={openMessage}
          className="bg-white text-dark-green py-3 px-8 rounded-full text-xl hover:bg-gray-200 transition duration-300"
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
    </section>
  );
}

export default Hero;