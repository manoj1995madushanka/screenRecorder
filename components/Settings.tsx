
import React from 'react';
import type { CaptureSettings } from '../types';
import { Icon } from './Icon';

interface SettingsProps {
  settings: CaptureSettings;
  setSettings: React.Dispatch<React.SetStateAction<CaptureSettings>>;
  disabled: boolean;
}

const Settings: React.FC<SettingsProps> = ({ settings, setSettings, disabled }) => {
  const handleToggle = (key: keyof CaptureSettings) => {
    if (disabled) return;
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const Toggle = ({ id, label, iconName, checked }: {id: keyof CaptureSettings, label: string, iconName: string, checked: boolean}) => (
    <button 
      onClick={() => handleToggle(id)}
      disabled={disabled}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all duration-200 ${
        checked 
        ? 'bg-indigo-600/20 border-indigo-500 text-white' 
        : 'bg-gray-700/50 border-gray-600 text-gray-300 hover:bg-gray-700'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="flex items-center gap-3">
        <Icon name={iconName} className="w-5 h-5" />
        <span className="font-medium">{label}</span>
      </div>
      <div className={`w-10 h-5 flex items-center rounded-full p-1 duration-300 ease-in-out ${checked ? 'bg-indigo-600' : 'bg-gray-500'}`}>
        <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform duration-300 ease-in-out ${checked ? 'translate-x-5' : ''}`}></div>
      </div>
    </button>
  );

  return (
    <div className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700 shadow-lg">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">Capture Settings</h2>
      <div className="space-y-3">
        <Toggle id="includeWebcam" label="Webcam" iconName="camera" checked={settings.includeWebcam} />
        <Toggle id="includeMicrophone" label="Microphone" iconName="mic" checked={settings.includeMicrophone} />
        <Toggle id="includeSystemAudio" label="System Audio" iconName="desktop" checked={settings.includeSystemAudio} />
      </div>
       <p className="text-xs text-gray-500 mt-4">
        Note: System audio capture is only available when sharing a browser tab on most systems.
      </p>
    </div>
  );
};

export default Settings;
