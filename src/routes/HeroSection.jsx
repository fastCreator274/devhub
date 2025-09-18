// src/components/HeroSection.jsx
import bgImage from '../assets/MSVB0261.JPG';
import React from 'react';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex-1 bg-gray-100 bg-cover bg-center flex flex-col justify-center items-start p-6 sm:p-8 lg:p-16"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-lg">
        Hi!
        <br />
        I'm Wilson
      </h2>

      <p className="mt-4 text-gray-200 text-sm sm:text-base md:text-lg max-w-lg drop-shadow">
        100% HTML5 Bootstrap templates made by{" "}
        <a
          href="https://colorlib.com"
          className="text-blue-300 underline hover:text-blue-400"
        >
          colorlib.com
        </a>
      </p>

      <button className="mt-6 px-4 sm:px-6 py-2 sm:py-3 bg-black text-white rounded-md hover:bg-gray-800 transition duration-300 text-sm sm:text-base">
        DOWNLOAD CV
      </button>
    </section>
  );
};

export default HeroSection;
