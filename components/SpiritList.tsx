
import React, { useState, useMemo } from 'react';
import { Spirit } from '../types';

interface SpiritListProps {
  spirits: Spirit[];
  onSelectSpirit: (spirit: Spirit) => void;
  selectedSpiritId?: number | null;
}

const SpiritList: React.FC<SpiritListProps> = ({ spirits, onSelectSpirit, selectedSpiritId }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSpirits = useMemo(() => {
    return spirits.filter(spirit =>
      spirit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      spirit.rank.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [spirits, searchTerm]);

  return (
    <div className="bg-gray-800/50 rounded-lg shadow-lg shadow-black/30 border border-yellow-700/30 p-4 h-full flex flex-col">
      <h2 className="font-cinzel text-2xl text-amber-400 mb-4 border-b border-gray-700 pb-2">The 72 Spirits</h2>
      <input
        type="text"
        placeholder="Search spirits..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-gray-900/70 border border-gray-600 rounded-md px-3 py-2 mb-4 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition"
      />
      <div className="overflow-y-auto flex-grow pr-2">
        <ul>
          {filteredSpirits.map(spirit => (
            <li key={spirit.id}>
              <button
                onClick={() => onSelectSpirit(spirit)}
                className={`w-full text-left p-3 rounded-md transition duration-200 ease-in-out mb-2 ${
                  selectedSpiritId === spirit.id
                    ? 'bg-yellow-800/50 text-white shadow-inner'
                    : 'hover:bg-gray-700/50'
                }`}
              >
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold text-amber-200">{spirit.id}. {spirit.name}</p>
                        <p className="text-xs text-gray-400">{spirit.rank}</p>
                    </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SpiritList;
