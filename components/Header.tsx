
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg shadow-black/20 border-b border-yellow-700/50">
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-3xl md:text-4xl font-cinzel font-bold text-amber-300 tracking-wider">
          Goetia
        </h1>
        <p className="text-sm text-gray-400 font-cinzel tracking-widest">The Digital Grimoire</p>
      </div>
    </header>
  );
};

export default Header;
