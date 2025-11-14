
import React from 'react';

const Header: React.FC = () => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
        <div className="container mx-auto max-w-7xl px-4">
            <nav className="flex justify-between items-center py-3 px-6 glass-card rounded-full">
                <a href="#" className="text-xl font-bold tracking-wider gradient-text">
                AbdeL IG
                </a>
                <ul className="hidden md:flex items-center space-x-8">
                {navLinks.map((link) => (
                    <li key={link.name}>
                    <a
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-colors duration-300"
                    >
                        {link.name}
                    </a>
                    </li>
                ))}
                </ul>
                <a href="#contact" className="hidden md:block bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 px-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/30">
                    Connect
                </a>
            </nav>
        </div>
    </header>
  );
};

export default Header;
