import { Pause } from 'lucide-react';
import { Switch } from '../ui/Switch';

interface AutoPauseControlProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const AutoPauseControl = ({
  checked,
  onCheckedChange,
}: AutoPauseControlProps) => (
  <div className="flex items-center gap-2 text-sm text-muted-foreground">
    <Switch
      checked={checked}
      onCheckedChange={onCheckedChange}
      aria-label="Toggle auto-pause"
    />
    <span>Auto-pause after 2s</span>
  </div>
);
