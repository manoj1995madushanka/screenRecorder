
export enum RecordingState {
  IDLE = 'IDLE',
  PREPARING = 'PREPARING',
  RECORDING = 'RECORDING',
  STOPPED = 'STOPPED',
  ERROR = 'ERROR',
}

export interface MediaItem {
  id: string;
  type: 'video' | 'screenshot';
  url: string;
  timestamp: number;
  name: string;
}

export interface CaptureSettings {
  includeWebcam: boolean;
  includeMicrophone: boolean;
  includeSystemAudio: boolean;
}
