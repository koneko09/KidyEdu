import { useEffect, useRef, useState } from 'react';
import { formatTime } from '@/lib/utils/common';
import {
  StepBackwardOutlined,
  StepForwardOutlined,
  PlayCircleFilled,
  PauseCircleFilled,
  UndoOutlined,
  RedoOutlined,
} from '@ant-design/icons';

interface AudioPlayerProps {
  src: string;
  fileName?: string;
}

// Waveform bar base heights (percentage, 0-100)
const WAVE_BARS = [
  30, 58, 80, 45, 90, 55, 72, 40, 85, 62, 50, 70, 35, 95, 60, 78, 42, 88, 52, 68, 38, 82, 62, 72,
  48, 92, 58, 76, 44, 86, 36, 74, 56, 66, 46, 84, 64, 70, 32, 78,
];

// Animation durations & delays per bar for organic feel
const BAR_ANIM_DURATION = WAVE_BARS.map((_, i) => 0.6 + (i % 6) * 0.08);
const BAR_ANIM_DELAY = WAVE_BARS.map((_, i) => (i % 9) * 0.07);

export const AudioPlayer = ({ src, fileName = 'Audio' }: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const progress = duration > 0 ? currentTime / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration);
    const onEnded = () => setPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('loadedmetadata', onDurationChange);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('loadedmetadata', onDurationChange);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(audio.currentTime + seconds, audio.duration || 0));
  };

  const handleWaveClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  return (
    <div
      className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm select-none"
      style={{ minWidth: 260 }}
    >
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* File name */}
      <p className="text-sm font-semibold text-gray-800 truncate mb-3" title={fileName}>
        {fileName}
      </p>

      {/* Waveform */}
      <div
        className="flex items-end gap-px h-36 cursor-pointer mb-2 rounded overflow-hidden"
        onClick={handleWaveClick}
        title="Nhấn để tua"
      >
        {WAVE_BARS.map((h, i) => {
          const barProgress = i / WAVE_BARS.length;
          const isPlayed = barProgress < progress;
          return (
            <div
              key={i}
              className={`flex-1 rounded-sm transition-colors duration-100 ${isPlayed ? 'bg-sky-400' : 'bg-gray-200'}`}
              style={{
                height: `${h}%`,
                transformOrigin: 'bottom',
                animation: playing
                  ? `wave-bar ${BAR_ANIM_DURATION[i]}s ease-in-out ${BAR_ANIM_DELAY[i]}s infinite`
                  : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Time display */}
      <div className="flex justify-between text-xs text-gray-400 mb-4 px-0.5">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-5">
        {/* Go to start */}
        <button
          type="button"
          onClick={() => {
            const a = audioRef.current;
            if (a) a.currentTime = 0;
          }}
          className="text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
          title="Về đầu"
        >
          <StepBackwardOutlined style={{ fontSize: 18 }} />
        </button>

        {/* Rewind 10s */}
        <button
          type="button"
          onClick={() => skip(-10)}
          className="text-gray-500 hover:text-gray-700 cursor-pointer transition-colors flex flex-col items-center leading-none gap-0.5"
          title="Lùi 10 giây"
        >
          <UndoOutlined style={{ fontSize: 18 }} />
          <span className="text-[9px]">10</span>
        </button>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          className="text-sky-400 hover:text-sky-500 cursor-pointer transition-colors flex-shrink-0"
          title={playing ? 'Tạm dừng' : 'Phát'}
        >
          {playing ? (
            <PauseCircleFilled style={{ fontSize: 48 }} />
          ) : (
            <PlayCircleFilled style={{ fontSize: 48 }} />
          )}
        </button>

        {/* Forward 10s */}
        <button
          type="button"
          onClick={() => skip(10)}
          className="text-gray-500 hover:text-gray-700 cursor-pointer transition-colors flex flex-col items-center leading-none gap-0.5"
          title="Tiến 10 giây"
        >
          <RedoOutlined style={{ fontSize: 18 }} />
          <span className="text-[9px]">10</span>
        </button>

        {/* Go to end */}
        <button
          type="button"
          onClick={() => {
            const a = audioRef.current;
            if (a && a.duration) a.currentTime = a.duration;
          }}
          className="text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
          title="Về cuối"
        >
          <StepForwardOutlined style={{ fontSize: 18 }} />
        </button>
      </div>
    </div>
  );
};
