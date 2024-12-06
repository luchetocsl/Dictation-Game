import { Pause } from 'lucide-react';
import { Switch } from '../ui/Switch';

interface AutoPauseControlProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const AutoPauseControl = ({ checked, onCheckedChange }: AutoPauseControlProps) => (
  <div className="flex items-center gap-2">
    <Switch
      checked={checked}
      onCheckedChange={onCheckedChange}
      className="data-[state=checked]:bg-primary"
    />
    <div className="flex items-center gap-1 text-sm text-secondary-foreground">
      <Pause size={14} />
      <span>Auto-pause</span>
    </div>
  </div>
);
