import React from 'react';
import { SparklesIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <SparklesIcon />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-slate-800">AI Event Card Generator</h1>
                <p className="text-sm text-slate-500">Create beautiful invitations with the power of Gemini</p>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
