import React from 'react';
import { Venture } from '../types';

interface VentureCardProps {
  venture: Venture;
  isLoading: boolean;
}

export const VentureCard: React.FC<VentureCardProps> = ({ venture, isLoading }) => {
  return (
    <a 
      href={venture.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative flex flex-col items-center bg-chainsaw-light rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-700 hover:border-slate-500"
    >
      <div className={`w-full h-48 ${venture.themeColor} bg-opacity-10 flex items-center justify-center p-6 transition-colors duration-300 group-hover:bg-opacity-20`}>
        {isLoading && venture.isGenerated ? (
           <div className="animate-pulse flex flex-col items-center">
             <div className="h-24 w-24 bg-slate-600 rounded-full mb-2"></div>
             <span className="text-xs text-slate-400">Generating Brand Identity...</span>
           </div>
        ) : (
          <img 
            src={venture.logoUrl} 
            alt={`${venture.name} Logo`} 
            className="h-full w-auto object-contain drop-shadow-md transform transition-transform duration-500 group-hover:scale-110"
          />
        )}
      </div>
      
      <div className="p-6 text-center w-full">
        <h3 className="text-xl font-bold text-white mb-2 font-serif tracking-wide">{venture.name}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{venture.description}</p>
        
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-chainsaw-accent text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          Visit Site 
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </a>
  );
};