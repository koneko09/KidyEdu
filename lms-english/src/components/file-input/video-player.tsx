import { useEffect, useRef, useState } from 'react';
import { formatTime } from '@/lib/utils/common';
import {
  CaretRightFilled,
  PauseOutlined,
  StepBackwardOutlined,
  StepForwardOutlined,
  FullscreenOutlined,
} from '@ant-design/icons';

interface VideoPlayerProps {
  src: string;
}

export const VideoPlayer = ({ src }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => setCurrentTime(video.currentTime);
    const onMeta = () => setDuration(video.duration);
    const onEnded = () => setPlaying(false);
    video.addEventListener('timeupdate', onTime);
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('durationchange', onMeta);
    video.addEventListener('ended', onEnded);
    return () => {
      video.removeEventListener('timeupdate', onTime);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('durationchange', onMeta);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.play();
      setPlaying(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen();
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const showControls = !playing || hovered;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-black select-none flex flex-col ${
        fullscreen ? '' : 'rounded-xl'
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        className="w-full block"
        style={{
          cursor: 'pointer',
          flex: fullscreen ? 1 : undefined,
          minHeight: 0,
        }}
        onClick={togglePlay}
      />

      {/* Bottom gradient + controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 transition-opacity duration-200 ${showControls ? 'opacity-100' : 'opacity-0'}`}
      >
        {/* Gradient fade */}
        <div className="h-12 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

        {/* Progress bar */}
        <div className="h-1 bg-white/30 cursor-pointer mx-0" onClick={handleSeek}>
          <div
            className="h-full bg-sky-400 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Control bar */}
        <div className="flex items-center gap-3 px-3 py-2 bg-black/70 text-white">
          {/* Play/Pause */}
          <button
            type="button"
            onClick={togglePlay}
            className="cursor-pointer hover:text-sky-300 transition-colors"
          >
            {playing ? (
              <PauseOutlined style={{ fontSize: 18 }} />
            ) : (
              <CaretRightFilled style={{ fontSize: 18 }} />
            )}
          </button>

          {/* Restart */}
          <button
            type="button"
            onClick={() => {
              const v = videoRef.current;
              if (v) v.currentTime = 0;
            }}
            className="cursor-pointer hover:text-sky-300 transition-colors"
          >
            <StepBackwardOutlined style={{ fontSize: 16 }} />
          </button>

          {/* Skip to end */}
          <button
            type="button"
            onClick={() => {
              const v = videoRef.current;
              if (v && v.duration) v.currentTime = v.duration;
            }}
            className="cursor-pointer hover:text-sky-300 transition-colors"
          >
            <StepForwardOutlined style={{ fontSize: 16 }} />
          </button>

          {/* Time */}
          <span className="text-xs text-white/80 tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Fullscreen */}
          <button
            type="button"
            onClick={handleFullscreen}
            className="cursor-pointer hover:text-sky-300 transition-colors"
          >
            <FullscreenOutlined style={{ fontSize: 16 }} />
          </button>
        </div>
      </div>
    </div>
  );
};
