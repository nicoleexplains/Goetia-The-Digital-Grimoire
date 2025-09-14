
import React from 'react';

export interface Spirit {
  id: number;
  name: string;
  otherNames?: string;
  rank: string;
  legions: number;
  description: string;
  sigil: React.FC<React.SVGProps<SVGSVGElement>>;
}
