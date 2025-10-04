import React from 'react';
import CardPreview from './CardPreview';
import { CardDetails, EventType } from '../types';
import { RetryIcon } from './icons';

interface CardGalleryProps {
  eventType: EventType;
  details: CardDetails;
  aiImageUrl: string | null;
  onStartOver: () => void;
  onRetry: () => void;
}

const CardGallery: React.FC<CardGalleryProps> = ({ eventType, details, aiImageUrl, onStartOver, onRetry }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Your Cards are Ready!</h2>
      <p className="text-slate-600 mb-8 max-w-2xl mx-auto">Drag text to move it, click to edit. Download your favorite design or start over.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 justify-items-center">
        <div className="w-full max-w-sm">
          <h3 className="text-xl font-semibold mb-3">Pre-built Template</h3>
          <CardPreview details={details} templateId="classic" eventType={eventType} />
        </div>
        <div className="w-full max-w-sm">
           <div className="flex items-center justify-between mb-3">
             <h3 className="text-xl font-semibold">AI-Generated Design</h3>
             <button onClick={onRetry} className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                <RetryIcon />
                Retry with AI
             </button>
           </div>
          {aiImageUrl ? (
            <CardPreview details={details} backgroundImage={aiImageUrl} eventType={eventType} />
          ) : (
             <div className="aspect-[9/16] flex items-center justify-center bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300">
                <p className="text-slate-500 text-center px-4">AI background generation failed. <br/> Please try again.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12">
        <button
          onClick={onStartOver}
          className="px-8 py-3 text-md font-semibold text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Start Over
        </button>
      </div>
    </div>
  );
};

export default CardGallery;