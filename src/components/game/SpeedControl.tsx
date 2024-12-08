import { Timer } from 'lucide-react';

interface SpeedControlProps {
  speed: number;
  onToggle: () => void;
}

export const SpeedControl = ({ speed, onToggle }: SpeedControlProps) => (
  <div className="flex items-center gap-2">
    
    <div 
      onClick={onToggle}
      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary-foreground rounded-md hover:bg-secondary-foreground/10 transition-colors cursor-pointer"
    >
      <span className="text-sm text-secondary-foreground">Playback Speed:</span>
      <Timer size={18} />
      <span>{speed === 1 ? '1x' : speed === 0.75 ? '0.75x' : '0.5x'}</span>
    </div>
  </div>
);
