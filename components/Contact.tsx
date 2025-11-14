
import React from 'react';
import { InstagramIcon } from './icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 text-center">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Let's Shape the <span className="gradient-text">Future Together</span>
        </h2>
        <p className="text-lg text-gray-400 mb-8">
          Ready to revolutionize your learning journey or integrate cutting-edge solutions into your organization? Let's connect and explore the possibilities.
        </p>
        <div className="flex justify-center items-center space-x-6">
          <a
            href="https://www.instagram.com/abdel_ig"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center space-x-3 bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-pink-500/30"
          >
            <InstagramIcon className="h-6 w-6" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </div>
       <footer className="mt-20 border-t border-gray-800 pt-8">
        <p className="text-gray-500">&copy; {new Date().getFullYear()} AbdeL IG. All rights reserved.</p>
        <p className="text-gray-600 text-sm mt-2">Futuristic Portfolio Crafted by AI</p>
      </footer>
    </section>
  );
};

export default Contact;
