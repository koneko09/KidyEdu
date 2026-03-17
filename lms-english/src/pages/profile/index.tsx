import { useState } from 'react';
import type { FC } from 'react';
import { AvatarUpload } from '@/components';
import { useAuthStore } from '@/lib/store/auth';
import { getMinioUrl } from '@/lib/utils/minio';
import { ProfileInfoForm } from './components/profile-info-form';
import { ChangePasswordCard } from './components/change-password-card';

export const ProfilePage: FC<{ contanerProfile?: string }> = ({ contanerProfile }) => {
  const { currentUser } = useAuthStore();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarRemoved, setAvatarRemoved] = useState(false);

  const handleAvatarChange = (file: File | null) => {
    setAvatarFile(file);
    setAvatarRemoved(file === null);
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${contanerProfile}`}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý tài khoản</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="flex flex-col gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl text-center shadow-sm p-6">
            <AvatarUpload
              currentSrc={getMinioUrl(currentUser?.avatar)}
              onChange={handleAvatarChange}
            />
          </div>
          <ChangePasswordCard />
        </div>
        <div className="flex-1 min-w-0 space-y-6">
          <ProfileInfoForm avatarFile={avatarFile} avatarRemoved={avatarRemoved} />
        </div>
      </div>
    </div>
  );
};
