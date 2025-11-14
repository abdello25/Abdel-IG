
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center p-4">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tighter">
          <span className="gradient-text">Revolutionizing</span>
          <br />
          Language Education
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-400 mb-8">
          A visionary educator bridging the gap between timeless pedagogy and cutting-edge AI to shape the future of learning.
        </p>
        <div className="flex justify-center items-center space-x-4">
          <a
            href="#about"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/30"
          >
            Explore My Vision
          </a>
          <a
            href="#contact"
            className="border-2 border-gray-600 hover:border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
