import { useEffect, useRef, useState } from 'react';

export const useAudioAnalyzer = (audioElement: HTMLAudioElement | null) => {
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [audioData, setAudioData] = useState<{
    average: number;
    frequency: Float32Array | null;
  }>({ average: 0, frequency: null });

  useEffect(() => {
    if (!audioElement) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const analyzer = audioContext.createAnalyser();
    analyzer.fftSize = 256;
    const source = audioContext.createMediaElementSource(audioElement);
    source.connect(analyzer);
    analyzer.connect(audioContext.destination);

    analyzerRef.current = analyzer;
    sourceRef.current = source;

    const bufferLength = analyzer.frequencyBinCount;
    const dataArray = new Float32Array(bufferLength);

    const updateData = () => {
      if (!analyzer) return;
      
      analyzer.getFloatFrequencyData(dataArray);
      
      // Convert from dB to linear amplitude and calculate average
      const linearData = dataArray.map(db => Math.pow(10, db / 20));
      const average = linearData.reduce((a, b) => a + b) / linearData.length;
      
      setAudioData({
        average: Math.min(1, Math.max(0, average * 5)), // Normalize and amplify
        frequency: dataArray
      });

      requestAnimationFrame(updateData);
    };

    updateData();

    return () => {
      source.disconnect();
      analyzer.disconnect();
      audioContext.close();
    };
  }, [audioElement]);

  return audioData;
};
