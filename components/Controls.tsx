
import React from 'react';
import { RecordingState } from '../types';
import { Icon } from './Icon';

interface ControlsProps {
  recordingState: RecordingState;
  onStart: () => void;
  onStop: () => void;
  onScreenshot: () => void;
}

const Controls: React.FC<ControlsProps> = ({ recordingState, onStart, onStop, onScreenshot }) => {
  const isRecording = recordingState === RecordingState.RECORDING;
  const isPreparing = recordingState === RecordingState.PREPARING;
  const isDisabled = isRecording || isPreparing;

  return (
    <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700 shadow-lg flex flex-col gap-4">
      {isRecording ? (
        <button
          onClick={onStop}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          <div className="w-5 h-5 bg-white rounded-sm"></div>
          <span>Stop Recording</span>
        </button>
      ) : (
        <button
          onClick={onStart}
          disabled={isPreparing}
          className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 disabled:bg-indigo-800 disabled:cursor-wait"
        >
          {isPreparing ? (
            <>
              <Icon name="spinner" className="w-5 h-5 animate-spin" />
              <span>Preparing...</span>
            </>
          ) : (
            <>
             <div className="relative w-5 h-5">
                <div className="absolute inset-0 bg-red-500 rounded-full animate-ping"></div>
                <div className="relative bg-red-500 w-5 h-5 rounded-full"></div>
             </div>
              <span>Start Recording</span>
            </>
          )}
        </button>
      )}
      <button
        onClick={onScreenshot}
        disabled={isDisabled}
        className="w-full flex items-center justify-center gap-3 bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon name="capture" className="w-5 h-5" />
        <span>Take Screenshot</span>
      </button>
    </div>
  );
};

export default Controls;
