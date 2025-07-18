import { Play, Pause } from "lucide-react";
import { TooltipRoot, TooltipTrigger, TooltipContent } from "../ui/Tooltip";
import { cn } from "../../lib/utils";

interface PlaybackButtonProps {
	isPlaying: boolean;
	onClick: () => void;
}

export const PlaybackButton = ({ isPlaying, onClick }: PlaybackButtonProps) => {
	return (
		<div className=''>
			<TooltipRoot>
				<TooltipTrigger asChild>
					<button
						onClick={onClick}
						className={cn(
							"relative w-12 h-12 rounded-full bg-neutral-800 text-neutral-100",
							"transition-colors flex items-center justify-center",
							"before:absolute before:inset-0 before:rounded-full before:animate-wobble",
							"before:border-4 before:border-neutral-800",
							isPlaying && "before:animate-wobble-active"
						)}
						aria-label={isPlaying ? "Pause" : "Play"}>
						{isPlaying ? (
							<Pause className='w-4 h-4' />
						) : (
							<Play className='w-4 h-4' />
						)}
					</button>
				</TooltipTrigger>

				<TooltipContent>
					<p>Play/Pause (Shift + Space)</p>
				</TooltipContent>
			</TooltipRoot>
		</div>
	);
};
