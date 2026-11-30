import React from "react";
import { TooltipProvider } from "./ui/Tooltip";

import { PlaybackButton } from "./game/PlaybackButton";
import { TimeControls } from "./game/TimeControls";
import { SpeedControl } from "./game/SpeedControl";
import { ActionButtons } from "./game/ActionButtons";
import { TranscriptionArea } from "./game/TranscriptionArea";
import { AutoPauseControl } from "./game/AutoPauseControl";
import { ProgressBar } from "./game/ProgressBar";
import type { Transcription } from "../hooks/useTranscriptionGame";
import { useTranscriptionGame } from "../hooks/useTranscriptionGame";
import { useGameKeyboardShortcuts } from "../hooks/useGameKeyboardShortcuts";

interface TranscriptionGameProps {
	transcriptions: Transcription[];
}

export function TranscriptionGame({ transcriptions }: TranscriptionGameProps) {
	const {
		currentTranscription,
		isPlaying,
		playbackRate,
		userInput,
		showAnswer,
		autoPause,
		audioRef,
		currentIndex,
		totalItems,
		progress,
		duration,
		currentTime,
		setUserInput,
		setAutoPause,
		togglePlay,
		handleRewind,
		toggleSpeed,
		handleReset,
		handleCheck,
		toggleShowAnswer,
		handleNext,
		handlePrevious,
	} = useTranscriptionGame(transcriptions);

	useGameKeyboardShortcuts({
		togglePlay,
		handleRewind,
		toggleShowAnswer,
	});

	const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		// Prevent the textarea from capturing our keyboard shortcuts
		if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "Enter")) {
			e.preventDefault();
		}
	};

	return (
		<TooltipProvider>
			<div className='px-8 min-h-[calc(100vh-50px)] flex flex-col'>
				{/* Header: Title, Play Button, Audio Controls */}
				<header className='flex flex-col mt-8 max-w-2xl w-full pt-2 pb-6 space-y-6 flex-none'>
					<div className='text-2xl flex flex-row items-center gap-4'>
						<PlaybackButton
							isPlaying={isPlaying}
							onClick={togglePlay}
						/>
						{currentTranscription.title}
					</div>
					<audio
						ref={audioRef}
						src={`${import.meta.env.BASE_URL}${currentTranscription.audioPath.replace(/^\//, "")}`}
						onEnded={() => setIsPlaying(false)}
					/>
					<div className='w-full grid grid-cols-[auto_1fr_auto] items-center gap-4'>
						<div className='flex items-center gap-2'>
							<TimeControls onRewind={handleRewind} />
						</div>
						<ProgressBar
							progress={progress}
							duration={duration}
							currentTime={currentTime}
						/>
						<div />
					</div>
				</header>

				{/* Footer: Transcription Area & Actions pinned to bottom */}
				<footer className='flex-grow flex flex-col justify-end'>
					<div className='max-w-2xl w-full pb-6 gap-4 flex flex-col'>
						<TranscriptionArea
							value={userInput}
							onChange={(e) => setUserInput(e.target.value)}
							onKeyDown={handleKeyDown}
							showAnswer={showAnswer}
							answerText={currentTranscription.text}
						/>
						<ActionButtons
							onCheck={handleCheck}
							onReset={handleReset}
							onShowAnswer={toggleShowAnswer}
							onPrevious={handlePrevious}
							onNext={handleNext}
							showAnswer={showAnswer}
							currentIndex={currentIndex}
							totalItems={totalItems}
						/>
						<div className='flex items-center gap-2'>
							<AutoPauseControl
								checked={autoPause}
								onCheckedChange={setAutoPause}
							/>
							<SpeedControl
								speed={playbackRate}
								onToggle={toggleSpeed}
							/>
						</div>
					</div>
				</footer>
			</div>
		</TooltipProvider>
	);
}
