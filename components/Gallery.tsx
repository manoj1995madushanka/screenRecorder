
import React from 'react';
import type { MediaItem } from '../types';
import { Icon } from './Icon';

interface GalleryProps {
  mediaItems: MediaItem[];
  onSelectItem: (item: MediaItem) => void;
  selectedItem: MediaItem | null;
  onClearGallery: () => void;
}

const Gallery: React.FC<GalleryProps> = ({ mediaItems, onSelectItem, selectedItem, onClearGallery }) => {
  if (mediaItems.length === 0) return null;

  return (
    <footer className="bg-gray-900/50 border-t border-gray-700/50 p-4 sticky bottom-0 z-10 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Recent Captures</h2>
        <button 
          onClick={onClearGallery}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <Icon name="trash" className="w-4 h-4" />
          Clear All
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {mediaItems.map(item => (
          <button
            key={item.id}
            onClick={() => onSelectItem(item)}
            className={`flex-shrink-0 w-40 h-24 rounded-lg overflow-hidden relative border-2 transition-all duration-200 ${
              selectedItem?.id === item.id ? 'border-indigo-500 scale-105' : 'border-transparent hover:border-indigo-600'
            }`}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            {item.type === 'video' ? (
                <video src={item.url} className="w-full h-full object-cover" />
            ) : (
                <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
            )}
            <div className="absolute top-1.5 right-1.5 bg-black/50 p-1 rounded-full">
                <Icon name={item.type === 'video' ? 'play' : 'capture'} className="w-4 h-4 text-white" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-xs text-white truncate">{item.name}</p>
            </div>
          </button>
        ))}
      </div>
    </footer>
  );
};

export default Gallery;
