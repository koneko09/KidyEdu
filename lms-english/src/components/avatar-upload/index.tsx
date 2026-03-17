import { useState } from 'react';
import { Button, Image, Upload } from 'antd';
import { CloseOutlined, UserOutlined } from '@ant-design/icons';

interface AvatarUploadProps {
  currentSrc?: string;
  onChange?: (file: File | null) => void;
  variant?: 'square' | 'circle';
}

export const AvatarUpload = ({ currentSrc, onChange, variant = 'square' }: AvatarUploadProps) => {
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>();
  const [removed, setRemoved] = useState(false);

  const avatarSrc = removed ? undefined : (avatarPreview ?? currentSrc);

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAvatarPreview(undefined);
    setRemoved(true);
    onChange?.(null);
  };

  const uploadProps = {
    accept: 'image/*',
    showUploadList: false,
    beforeUpload: (file: File) => {
      setAvatarPreview(URL.createObjectURL(file));
      setRemoved(false);
      onChange?.(file);
      return false;
    },
  };

  if (variant === 'circle') {
    return (
      <div className="flex flex-col items-center">
        <div className="relative mb-3" style={{ width: 120, height: 120 }}>
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-100">
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt="avatar"
                className="!w-full !h-full !object-cover !block"
                styles={{ root: { width: '100%', height: '100%' } }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <UserOutlined style={{ fontSize: 48 }} />
              </div>
            )}
          </div>
          {avatarSrc && (
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-1 -right-1 z-10 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer"
            >
              <CloseOutlined style={{ fontSize: 10 }} />
            </button>
          )}
        </div>
        <Upload {...uploadProps}>
          <Button size="small" className="border-gray-300 text-gray-700">
            Tải ảnh lên
          </Button>
        </Upload>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-48 xl:w-56 flex-shrink-0">
      {/* Outer wrapper: NOT overflow-hidden so the X button at -top-2 -right-2 stays visible */}
      <div className="relative mb-3" style={{ width: '100%', aspectRatio: '1 / 1' }}>
        {/* Rounded clip box for image only */}
        <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt="avatar"
              className="!w-full !h-full !object-cover !block "
              styles={{ root: { width: '100%', height: '100%' } }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <UserOutlined style={{ fontSize: 72 }} />
            </div>
          )}
        </div>

        {/* X button outside overflow-hidden, always on top */}
        {avatarSrc && (
          <button
            type="button"
            onClick={handleRemove}
            className="absolute cursor-pointer -top-2 -right-2 z-10 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
          >
            <CloseOutlined style={{ fontSize: 10 }} />
          </button>
        )}
      </div>

      {/* Upload wraps only the button */}
      <Upload {...uploadProps}>
        <Button block className="border-gray-300 text-gray-700">
          Tải ảnh lên
        </Button>
      </Upload>
    </div>
  );
};
