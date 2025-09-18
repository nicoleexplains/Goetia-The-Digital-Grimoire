import React, { useState, useCallback, useEffect } from 'react';
import { Spirit, Consultation, HistoryLog } from '../types';
import { consultSpirit } from '../services/geminiService';

interface ScryingMirrorProps {
  spirit: Spirit;
}

const STORAGE_KEY = 'goetia_scrying_history';

// --- LocalStorage Helper Functions ---

const getHistory = (): HistoryLog => {
  try {
    const rawHistory = localStorage.getItem(STORAGE_KEY);
    return rawHistory ? JSON.parse(rawHistory) : {};
  } catch (error) {
    console.error("Failed to parse history from localStorage", error);
    return {};
  }
};

const saveConsultation = (spiritId: number, consultation: Consultation) => {
  const history = getHistory();
  const spiritHistory = history[spiritId] || [];
  // Add new consultation to the beginning of the array
  spiritHistory.unshift(consultation);
  history[spiritId] = spiritHistory;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

const clearHistoryForSpirit = (spiritId: number) => {
    const history = getHistory();
    delete history[spiritId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};


const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-amber-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const ScryingMirror: React.FC<ScryingMirrorProps> = ({ spirit }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<Consultation[]>([]);

  useEffect(() => {
    // Reset state and load history when spirit changes
    setQuestion('');
    setResponse('');
    const allHistory = getHistory();
    setHistory(allHistory[spirit.id] || []);
  }, [spirit]);

  const handleConsult = useCallback(async () => {
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setResponse('');
    const spiritResponse = await consultSpirit(spirit, question);
    setResponse(spiritResponse);
    setIsLoading(false);

    // Save to history
    const newConsultation = { question, response: spiritResponse };
    saveConsultation(spirit.id, newConsultation);
    setHistory(prevHistory => [newConsultation, ...prevHistory]);
    setQuestion('');

  }, [question, isLoading, spirit]);
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleConsult();
    }
  };

  const handleClearHistory = () => {
    if (window.confirm(`Are you sure you want to clear the consultation history for ${spirit.name}? This cannot be undone.`)) {
        clearHistoryForSpirit(spirit.id);
        setHistory([]);
    }
  }

  return (
    <div className="bg-black/30 rounded-lg p-6 border border-gray-700 shadow-inner">
      <h3 className="font-cinzel text-xl text-amber-400 mb-4">Scrying Mirror</h3>
      <div className="space-y-4">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Pose your question to ${spirit.name}...`}
          rows={2}
          className="w-full bg-gray-900/70 border border-gray-600 rounded-md px-3 py-2 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition resize-none"
          disabled={isLoading}
        />
        <button
          onClick={handleConsult}
          disabled={isLoading || !question.trim()}
          className="w-full flex items-center justify-center bg-yellow-700 hover:bg-yellow-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out"
        >
          {isLoading ? <LoadingSpinner /> : `Consult ${spirit.name}`}
        </button>
      </div>

      {(isLoading || response) && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <h4 className="font-cinzel text-lg text-amber-500 mb-2">A Vision Forms...</h4>
          <div className="bg-gray-900/50 p-4 rounded-md min-h-[80px]">
            {isLoading && !response && <p className="text-gray-400 italic">The ether swirls, awaiting a message...</p>}
            <p className="text-gray-300 whitespace-pre-wrap font-serif italic">{response}</p>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700">
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-cinzel text-lg text-amber-500">Consultation History</h4>
                <button 
                    onClick={handleClearHistory}
                    className="text-xs text-gray-400 hover:text-red-500 transition duration-200"
                    aria-label={`Clear history for ${spirit.name}`}
                >
                    Clear History
                </button>
            </div>
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {history.map((consultation, index) => (
                    <div key={index} className="bg-gray-900/50 p-3 rounded-md text-sm">
                        <p className="font-bold text-amber-300 mb-1">Your Inquiry:</p>
                        <p className="text-gray-300 mb-2 pl-2 border-l-2 border-gray-600">{consultation.question}</p>
                        <p className="font-bold text-amber-400 mb-1">The Spirit's Vision:</p>
                        <p className="text-gray-300 whitespace-pre-wrap font-serif italic pl-2 border-l-2 border-gray-600">{consultation.response}</p>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default ScryingMirror;
