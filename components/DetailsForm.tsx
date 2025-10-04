import React, { useState } from 'react';
import { EventType, CardDetails, FormField } from '../types';
import { FORM_CONFIGS, SAMPLE_DATA } from '../constants';
import { generateInspirationalMessage } from '../services/geminiService';
import { MagicWandIcon } from './icons';

interface DetailsFormProps {
  eventType: EventType;
  onSubmit: (details: CardDetails, style: string) => void;
  onBack: () => void;
}

const DetailsForm: React.FC<DetailsFormProps> = ({ eventType, onSubmit, onBack }) => {
  const formConfig = FORM_CONFIGS[eventType];
  const initialDetails = formConfig.reduce((acc, field) => ({ ...acc, [field.id]: '' }), {});
  
  const [details, setDetails] = useState<CardDetails>(initialDetails);
  const [style, setStyle] = useState<string>('Elegant and floral');
  const [isGeneratingMessage, setIsGeneratingMessage] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(details, style);
  };
  
  const handleQuickFill = () => {
    setDetails(SAMPLE_DATA[eventType]);
  };
  
  const handleMagicMessage = async () => {
    if(!details.title) {
        alert("Please fill out the main title field first to give the AI some context!");
        return;
    }
    setIsGeneratingMessage(true);
    try {
        const message = await generateInspirationalMessage(eventType, details.title);
        setDetails(prev => ({...prev, message: message}));
    } catch (e) {
        console.error(e);
        alert("Sorry, the magic message could not be generated. Please try again.");
    } finally {
        setIsGeneratingMessage(false);
    }
  };

  const eventNameWithSpaces = eventType.replace(/([A-Z])/g, ' $1');
  const eventName = eventNameWithSpaces.charAt(0).toUpperCase() + eventNameWithSpaces.slice(1);


  return (
    <div>
       <h2 className="text-3xl font-bold text-slate-800 mb-2">Enter Details for the {eventName}</h2>
       <p className="text-slate-600 mb-8">Fill out the information below. This text will appear on your invitation card.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {formConfig.map((field: FormField) => (
            <div key={field.id}>
                <div className="flex justify-between items-center mb-1">
                    <label htmlFor={field.id} className="block text-sm font-medium text-slate-700">{field.label}</label>
                    {field.id === 'message' && (
                        <button type="button" onClick={handleMagicMessage} disabled={isGeneratingMessage} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 disabled:opacity-50 disabled:cursor-wait">
                           <MagicWandIcon />
                           {isGeneratingMessage ? 'Generating...' : 'Magic Message'}
                        </button>
                    )}
                </div>
                 {field.type === 'textarea' ? (
                    <textarea
                        id={field.id}
                        name={field.id}
                        value={details[field.id]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        rows={3}
                        required={field.required}
                        className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                 ) : (
                    <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        value={details[field.id]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                 )}
            </div>
        ))}
        
        <div>
            <label htmlFor="style" className="block text-sm font-medium text-slate-700 mb-1">AI Background Style</label>
            <input
                id="style"
                name="style"
                type="text"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                placeholder="e.g., modern minimalist, vintage watercolor, playful and colorful"
                required
                className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <p className="text-xs text-slate-500 mt-1">Describe the visual style you want Gemini to create.</p>
        </div>

        <div className="flex items-center justify-between pt-4 flex-wrap gap-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2 text-sm font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-colors"
          >
            Back
          </button>
          <div className="flex items-center gap-4">
            <button
                type="button"
                onClick={handleQuickFill}
                className="px-6 py-2 text-sm font-semibold text-indigo-600 bg-indigo-100 border border-indigo-200 rounded-md hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400 transition-colors"
            >
                Quick Fill
            </button>
            <button
                type="submit"
                className="inline-flex justify-center px-6 py-2 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
                Generate Cards
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default DetailsForm;