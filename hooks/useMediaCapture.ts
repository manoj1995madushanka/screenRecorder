
import { useState, useRef, useCallback } from 'react';
import type { CaptureSettings, MediaItem } from '../types';
import { RecordingState } from '../types';

interface UseMediaCaptureProps {
  settings: CaptureSettings;
  onCaptureComplete: (item: MediaItem) => void;
}

export const useMediaCapture = ({ settings, onCaptureComplete }: UseMediaCaptureProps) => {
  const [recordingState, setRecordingState] = useState<RecordingState>(RecordingState.IDLE);
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const cleanupStreams = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (webcamStream) {
      webcamStream.getTracks().forEach(track => track.stop());
      setWebcamStream(null);
    }
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current = null;
    }
  }, [webcamStream]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && recordingState === RecordingState.RECORDING) {
      mediaRecorderRef.current.stop();
    }
  }, [recordingState]);

  const startRecording = useCallback(async () => {
    setRecordingState(RecordingState.PREPARING);
    setError(null);
    recordedChunksRef.current = [];

    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: settings.includeSystemAudio,
      });
      
      const combinedStream = new MediaStream([...displayStream.getTracks()]);
      
      if (settings.includeMicrophone) {
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        audioStream.getAudioTracks().forEach(track => combinedStream.addTrack(track));
      }

      if (settings.includeWebcam) {
        const camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        setWebcamStream(camStream);
      }
      
      mediaStreamRef.current = combinedStream;

      // Handle user stopping stream via browser UI
      displayStream.getVideoTracks()[0].addEventListener('ended', () => {
        stopRecording();
      });

      const recorder = new MediaRecorder(combinedStream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const name = `recording-${new Date().toISOString()}.webm`;
        onCaptureComplete({ id: url, type: 'video', url, timestamp: Date.now(), name });
        setRecordingState(RecordingState.STOPPED);
        cleanupStreams();
      };

      recorder.start();
      setRecordingState(RecordingState.RECORDING);

    } catch (err) {
      console.error('Error starting recording:', err);
      const message = (err as Error).name === 'NotAllowedError'
        ? 'Permission to access screen or microphone was denied.'
        : 'Could not start recording. Please check device permissions.';
      setError(message);
      setRecordingState(RecordingState.ERROR);
      cleanupStreams();
    }
  }, [settings, onCaptureComplete, cleanupStreams, stopRecording]);


  const takeScreenshot = useCallback(async () => {
    setError(null);
    try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
            video: { cursor: "always" } as MediaTrackConstraints,
            audio: false,
        });

        const track = stream.getVideoTracks()[0];
        // @ts-ignore ImageCapture is available in modern browsers
        const imageCapture = new ImageCapture(track);
        const bitmap = await imageCapture.grabFrame();
        track.stop(); // Stop the stream immediately after capture

        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext('2d');
        context?.drawImage(bitmap, 0, 0, bitmap.width, bitmap.height);
        
        const url = canvas.toDataURL('image/png');
        const name = `screenshot-${new Date().toISOString()}.png`;
        onCaptureComplete({ id: url, type: 'screenshot', url, timestamp: Date.now(), name });

    } catch (err) {
        console.error('Error taking screenshot:', err);
        const message = (err as Error).name === 'NotAllowedError'
          ? 'Permission to access the screen was denied.'
          : 'Could not take screenshot.';
        setError(message);
    }
  }, [onCaptureComplete]);

  return {
    recordingState,
    startRecording,
    stopRecording,
    takeScreenshot,
    webcamStream,
    error,
  };
};
