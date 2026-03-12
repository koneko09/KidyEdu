import { useState } from 'react';
import { Button, Image, Upload } from 'antd';
import { CloseOutlined, UserOutlined } from '@ant-design/icons';

interface AvatarUploadProps {
  currentSrc?: string;
  onChange?: (file: File | null) => void;
}

export const AvatarUpload = ({ currentSrc, onChange }: AvatarUploadProps) => {
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>();

  const avatarSrc = avatarPreview ?? currentSrc;

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAvatarFile(null);
    setAvatarPreview(undefined);
    onChange?.(null);
  };

  const uploadProps = {
    accept: 'image/*',
    showUploadList: false,
    beforeUpload: (file: File) => {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
      onChange?.(file);
      return false;
    },
  };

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
        {avatarFile && (
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-2 -right-2 z-10 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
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
