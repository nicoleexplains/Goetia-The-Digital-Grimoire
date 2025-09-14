
import React, { useState, useCallback, useEffect } from 'react';
import { Spirit } from '../types';
import { consultSpirit } from '../services/geminiService';

interface ScryingMirrorProps {
  spirit: Spirit;
}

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

  useEffect(() => {
    setQuestion('');
    setResponse('');
  }, [spirit]);

  const handleConsult = useCallback(async () => {
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setResponse('');
    const spiritResponse = await consultSpirit(spirit, question);
    setResponse(spiritResponse);
    setIsLoading(false);
  }, [question, isLoading, spirit]);
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleConsult();
    }
  };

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
    </div>
  );
};

export default ScryingMirror;
