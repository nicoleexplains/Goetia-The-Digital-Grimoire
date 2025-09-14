
import React, { useState, useCallback } from 'react';
import { Spirit } from './types';
import { spirits } from './constants/spirits';
import Header from './components/Header';
import SpiritList from './components/SpiritList';
import SpiritDetail from './components/SpiritDetail';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [selectedSpirit, setSelectedSpirit] = useState<Spirit | null>(spirits[0]);

  const handleSelectSpirit = useCallback((spirit: Spirit) => {
    setSelectedSpirit(spirit);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col md:flex-row container mx-auto p-4 gap-8">
        <div className="w-full md:w-1/3 lg:w-1/4">
          <SpiritList spirits={spirits} onSelectSpirit={handleSelectSpirit} selectedSpiritId={selectedSpirit?.id} />
        </div>
        <div className="w-full md:w-2/3 lg:w-3/4">
          <SpiritDetail spirit={selectedSpirit} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
