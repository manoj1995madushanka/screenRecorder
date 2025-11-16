
import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { MediaItem, CaptureSettings } from './types';
import { RecordingState } from './types';
import { useMediaCapture } from './hooks/useMediaCapture';
import Header from './components/Header';
import Settings from './components/Settings';
import Controls from './components/Controls';
import Gallery from './components/Gallery';

const App: React.FC = () => {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [settings, setSettings] = useState<CaptureSettings>({
    includeWebcam: false,
    includeMicrophone: true,
    includeSystemAudio: false,
  });

  const onCaptureComplete = useCallback((item: MediaItem) => {
    setMediaItems(prev => [item, ...prev]);
    setSelectedMedia(item);
  }, []);
  
  const {
    recordingState,
    startRecording,
    stopRecording,
    takeScreenshot,
    webcamStream,
    error,
  } = useMediaCapture({ settings, onCaptureComplete });

  const webcamVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (webcamVideoRef.current && webcamStream) {
      webcamVideoRef.current.srcObject = webcamStream;
    }
  }, [webcamStream]);

  const handleClearGallery = () => {
    mediaItems.forEach(item => URL.revokeObjectURL(item.url));
    setMediaItems([]);
    setSelectedMedia(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col font-sans">
      <Header />
      <main className="flex-grow flex flex-col lg:flex-row p-4 sm:p-6 lg:p-8 gap-6">
        <div className="lg:w-1/3 xl:w-1/4 flex flex-col gap-6">
          <Settings settings={settings} setSettings={setSettings} disabled={recordingState === RecordingState.RECORDING} />
          <Controls 
            recordingState={recordingState} 
            onStart={startRecording}
            onStop={stopRecording}
            onScreenshot={takeScreenshot}
          />
           {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-3 rounded-lg text-sm">{error}</div>}
        </div>
        
        <div className="lg:w-2/3 xl:w-3/4 flex-grow flex flex-col bg-gray-800/50 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
          <div className="flex-grow bg-black relative flex items-center justify-center">
            {selectedMedia ? (
              <>
                {selectedMedia.type === 'video' ? (
                  <video src={selectedMedia.url} controls autoPlay className="max-w-full max-h-full"></video>
                ) : (
                  <img src={selectedMedia.url} alt="Screenshot" className="max-w-full max-h-full object-contain" />
                )}
              </>
            ) : (
              <div className="text-center text-gray-500">
                <p className="text-lg">Your recordings and screenshots will appear here.</p>
                <p className="text-sm">Configure settings and start a capture.</p>
              </div>
            )}

            {recordingState === RecordingState.RECORDING && settings.includeWebcam && webcamStream && (
                <div className="absolute bottom-4 right-4 w-40 h-30 md:w-52 md:h-36 rounded-lg overflow-hidden border-2 border-indigo-500 shadow-lg transition-all duration-300">
                    <video ref={webcamVideoRef} autoPlay muted className="w-full h-full object-cover transform -scale-x-100"></video>
                </div>
            )}
          </div>
          <div className="bg-gray-800 p-3 flex justify-between items-center border-t border-gray-700">
            <span className="text-sm font-medium text-gray-400">
              {selectedMedia ? selectedMedia.name : "Preview"}
            </span>
            {selectedMedia && (
                <a 
                    href={selectedMedia.url} 
                    download={selectedMedia.name}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                >
                    Download
                </a>
            )}
          </div>
        </div>
      </main>
      
      <Gallery 
        mediaItems={mediaItems} 
        onSelectItem={setSelectedMedia} 
        selectedItem={selectedMedia}
        onClearGallery={handleClearGallery}
      />
    </div>
  );
};

export default App;
