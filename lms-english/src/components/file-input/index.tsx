import { useEffect, useState } from 'react';
import { Image, Upload, message } from 'antd';
import {
  CloudUploadOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FileOutlined,
  DeleteOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { AudioPlayer } from './audio-player';
import { VideoPlayer } from './video-player';
type FileMediaType = 'image' | 'audio' | 'video' | 'pdf' | 'word' | 'excel' | 'unknown';

function detectFileType(name: string): FileMediaType {
  const ext = name.split('?')[0].split('.').pop()?.toLowerCase() ?? '';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'avif'].includes(ext)) return 'image';
  if (['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a'].includes(ext)) return 'audio';
  if (['mp4', 'webm', 'ogv', 'avi', 'mov', 'mkv'].includes(ext)) return 'video';
  if (ext === 'pdf') return 'pdf';
  if (['doc', 'docx'].includes(ext)) return 'word';
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'excel';
  return 'unknown';
}

export interface FileInputProps {
  /** Called whenever the selected file changes (null = user removed). */
  onFileChange?: (file: File | null) => void;
  /** URL of an existing file already saved on the server. */
  currentUrl?: string | null;
  /** Passed to <input accept>. e.g. "image/*", "audio/*", "video/*", ".pdf,.docx" */
  accept?: string;
  disabled?: boolean;
  maxSizeMB?: number;
  /** Short hint shown below the upload prompt, e.g. "PNG, JPG, GIF (Tối đa 10MB)" */
  hint?: string;
}

const docIconMap = {
  pdf: FilePdfOutlined,
  word: FileWordOutlined,
  excel: FileExcelOutlined,
  unknown: FileOutlined,
};

export const FileInput = ({
  onFileChange,
  currentUrl,
  accept,
  disabled,
  maxSizeMB = 50,
  hint,
}: FileInputProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  // Revoke the previous blob URL when it changes or on unmount.
  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  const src = objectUrl ?? currentUrl ?? null;
  const mediaType = src ? detectFileType(file?.name ?? src) : undefined;
  const fileName = file?.name ?? src?.split('/').pop()?.split('?')[0] ?? 'Tệp đính kèm';

  const handleRemove = () => {
    setFile(null);
    setObjectUrl(null);
    onFileChange?.(null);
  };

  // ── Preview mode ──────────────────────────────────────────────────────────
  if (src) {
    return (
      <div className="relative group">
        {mediaType === 'image' && (
          <Image
            src={src}
            alt={fileName}
            className="rounded object-cover w-full h-full"
            preview={{ mask: 'Xem ảnh' }}
          />
        )}

        {mediaType === 'video' && <VideoPlayer src={src} />}

        {mediaType === 'audio' && <AudioPlayer src={src} fileName={fileName} />}

        {(mediaType === 'pdf' ||
          mediaType === 'word' ||
          mediaType === 'excel' ||
          mediaType === 'unknown') &&
          (() => {
            const Icon = docIconMap[mediaType as keyof typeof docIconMap] ?? FileOutlined;
            return (
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm bg-gray-50 border border-gray-200 rounded px-3 py-2"
              >
                <Icon />
                <span className="truncate max-w-xs">{fileName}</span>
                <DownloadOutlined className="text-gray-400 flex-shrink-0" />
              </a>
            );
          })()}

        {!disabled && (
          <button
            type="button"
            onClick={handleRemove}
            title="Xóa tệp"
            className="absolute cursor-pointer top-1 right-1 bg-white rounded-full shadow p-1 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <DeleteOutlined />
          </button>
        )}
      </div>
    );
  }

  // ── Disabled with no file ─────────────────────────────────────────────────
  if (disabled) {
    return <span className="text-gray-400 text-sm">Không có tệp</span>;
  }

  // ── Upload zone ───────────────────────────────────────────────────────────
  return (
    <div className="relative overflow-hidden">
      <Upload.Dragger
        accept={accept}
        showUploadList={false}
        maxCount={1}
        beforeUpload={(newFile) => {
          if (maxSizeMB && newFile.size > maxSizeMB * 1024 * 1024) {
            message.error(`Tệp phải nhỏ hơn ${maxSizeMB}MB`);
            return Upload.LIST_IGNORE;
          }
          setFile(newFile);
          setObjectUrl(URL.createObjectURL(newFile));
          onFileChange?.(newFile);
          return false;
        }}
      >
        <div className="py-3">
          <CloudUploadOutlined style={{ fontSize: 32, color: '#8c9db5' }} />
          <p className="font-medium text-blue-500 mt-2">Kéo thả tệp vào đây hoặc nhấn để chọn</p>
          {hint && <p className="text-gray-400 text-xs mt-1">{hint}</p>}
        </div>
      </Upload.Dragger>
    </div>
  );
};
