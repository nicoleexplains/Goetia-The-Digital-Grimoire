
import React from 'react';
import { Spirit } from '../types';
import ScryingMirror from './ScryingMirror';

interface SpiritDetailProps {
  spirit: Spirit | null;
}

const SpiritDetail: React.FC<SpiritDetailProps> = ({ spirit }) => {
  if (!spirit) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-800/50 rounded-lg shadow-lg shadow-black/30 p-8 border border-yellow-700/30">
        <div className="text-center">
            <h2 className="font-cinzel text-3xl text-gray-500">Select a Spirit</h2>
            <p className="text-gray-600">Choose an entity from the list to view its nature and consult its wisdom.</p>
        </div>
      </div>
    );
  }

  const Sigil = spirit.sigil;

  return (
    <div className="bg-gray-800/50 rounded-lg shadow-lg shadow-black/30 p-6 md:p-8 border border-yellow-700/30 h-full flex flex-col overflow-y-auto">
      <div className="flex flex-col sm:flex-row gap-6 mb-6 pb-6 border-b border-gray-700">
        <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-black rounded-full border-2 border-yellow-700/50 flex items-center justify-center p-2 shadow-lg shadow-black/50">
           <Sigil className="w-full h-full text-amber-300" />
        </div>
        <div>
            <h2 className="font-cinzel text-4xl font-bold text-amber-300">{spirit.name}</h2>
            <p className="text-yellow-500 text-lg">{spirit.rank}</p>
            <p className="text-sm text-gray-400 mt-1">Governs {spirit.legions} Legions of Spirits</p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-cinzel text-xl text-amber-400 mb-2">Description</h3>
        <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{spirit.description}</p>
      </div>

      <div className="mt-auto">
        <ScryingMirror spirit={spirit} />
      </div>

    </div>
  );
};

export default SpiritDetail;
