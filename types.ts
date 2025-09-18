import React from 'react';

export interface Spirit {
  id: number;
  name: string;
  otherNames?: string;
  rank: string;
  legions: number;
  description: string;
  // Fix: Corrected typo from SVGSVTElement to SVGSVGElement.
  sigil: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Consultation {
  question: string;
  response: string;
}

export interface HistoryLog {
  [spiritId: number]: Consultation[];
}