
import React from 'react';
import { Icon } from './Icon';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 sm:p-5 bg-gray-900/50 border-b border-gray-700/50 sticky top-0 z-10 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Icon name="video" className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Web Screen Recorder
        </h1>
      </div>
      <a 
        href="https://github.com/google/prompt-gallery"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="GitHub Repository"
      >
        <Icon name="github" className="w-6 h-6" />
      </a>
    </header>
  );
};

export default Header;
