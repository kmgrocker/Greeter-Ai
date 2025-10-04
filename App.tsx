import React, { useState, useCallback } from 'react';
import { EventType, CardDetails } from './types';
import { generateCardBackground } from './services/geminiService';
import CategorySelector from './components/CategorySelector';
import DetailsForm from './components/DetailsForm';
import CardGallery from './components/CardGallery';
import Header from './components/Header';
import Spinner from './components/Spinner';

type AppStep = 'category' | 'form' | 'gallery';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('category');
  const [eventType, setEventType] = useState<EventType | null>(null);
  const [cardDetails, setCardDetails] = useState<CardDetails | null>(null);
  const [style, setStyle] = useState<string>('');
  const [aiImageUrl, setAiImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCategorySelect = (type: EventType) => {
    setEventType(type);
    setStep('form');
    setCardDetails(null);
    setAiImageUrl(null);
    setError(null);
  };

  const generateAIImage = useCallback(async (currentEventType: EventType, currentStyle: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const imageUrl = await generateCardBackground(currentEventType, currentStyle);
      setAiImageUrl(imageUrl);
    } catch (e) {
      console.error(e);
      setError('Failed to generate AI background. Please try again.');
      setAiImageUrl(null);
    } finally {
      setIsLoading(false);
    }
  }, []);


  const handleFormSubmit = useCallback(async (details: CardDetails, newStyle: string) => {
    setCardDetails(details);
    setStyle(newStyle);
    setStep('gallery');
    if (eventType) {
      generateAIImage(eventType, newStyle);
    }
  }, [eventType, generateAIImage]);

  const handleRetry = useCallback(() => {
    if (eventType && style) {
      // Regenerate image without changing details
      generateAIImage(eventType, style);
    }
  }, [eventType, style, generateAIImage]);


  const handleBack = () => {
    setError(null);
    if (step === 'gallery') {
      setStep('form');
    } else if (step === 'form') {
      setStep('category');
      setEventType(null);
    }
  };
  
  const handleStartOver = () => {
    setStep('category');
    setEventType(null);
    setCardDetails(null);
    setAiImageUrl(null);
    setStyle('');
    setIsLoading(false);
    setError(null);
  };

  const renderStep = () => {
    switch (step) {
      case 'category':
        return <CategorySelector onSelect={handleCategorySelect} />;
      case 'form':
        return eventType && <DetailsForm eventType={eventType} onSubmit={handleFormSubmit} onBack={handleBack} />;
      case 'gallery':
        return (
          <div className="w-full">
            {isLoading && <div className="flex flex-col items-center justify-center gap-4 my-8">
                <Spinner />
                <p className="text-slate-600 text-center">Gemini is creating your unique design... <br/> This may take a moment.</p>
              </div>}
            {!isLoading && cardDetails && (
              <CardGallery
                eventType={eventType!}
                details={cardDetails}
                aiImageUrl={aiImageUrl}
                onStartOver={handleStartOver}
                onRetry={handleRetry}
              />
            )}
             {error && <div className="text-center text-red-500 mt-4">{error}</div>}
          </div>
        );
      default:
        return <CategorySelector onSelect={handleCategorySelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-slate-200">
         {renderStep()}
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-slate-500">
        <p>Powered by React, Tailwind CSS, and Gemini API</p>
      </footer>
    </div>
  );
};

export default App;