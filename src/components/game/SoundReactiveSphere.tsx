import { useEffect, useRef, useState } from 'react';
import { useAudioAnalyzer } from '../../hooks/useAudioAnalyzer';

interface SoundReactiveSphereProps {
  isPlaying: boolean;
  size?: number;
  audioElement?: HTMLAudioElement | null;
  progress?: number;
}

export const SoundReactiveSphere = ({ 
  isPlaying, 
  size = 240, 
  audioElement,
  progress = 0 
}: SoundReactiveSphereProps) => {
  const audioData = useAudioAnalyzer(audioElement);
  const [scale, setScale] = useState(1);
  
  useEffect(() => {
    let animationFrame: number;
    
    const animate = () => {
      // Smooth scale animation based on audio level
      const targetScale = 1 + (audioData.average * 0.3);
      const currentScale = scale + (targetScale - scale) * 0.1;
      setScale(currentScale);
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    if (isPlaying) {
      animate();
    } else {
      setScale(1);
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isPlaying, audioData.average, scale]);

  return (
    <div 
      className="relative"
      style={{ 
        width: size, 
        height: size,
      }}
    >
      {/* SVG Filters */}
      <svg width="0" height="0">
        <defs>
          <filter id="blob">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="blob"
            />
          </filter>
        </defs>
      </svg>

      {/* Animated Blob */}
      <div
        className="absolute inset-0 transition-transform duration-100 ease-out"
        style={{
          background: 'black',
          borderRadius: '50%',
          filter: 'url(#blob)',
          transform: `scale(${scale})`,
          opacity: isPlaying ? 0.9 : 0.7,
          transition: 'opacity 0.3s ease-out, transform 0.1s ease-out',
        }}
      />

      {/* Progress Ring */}
      <svg 
        className="absolute inset-0"
        viewBox="0 0 100 100"
        style={{
          transform: 'rotate(-90deg)',
          opacity: 0.15
        }}
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeDasharray={`${progress * 283} 283`}
          style={{
            transition: 'stroke-dasharray 0.1s ease-out'
          }}
        />
      </svg>
    </div>
  );
};
