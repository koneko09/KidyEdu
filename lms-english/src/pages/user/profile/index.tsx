import type { FC } from 'react';
import { ProfileHeader } from './components/profile-header';
import { ProfileOverviewCard } from './components/profile-overview-card';
import { ProfileEditForm } from './components/profile-edit-form';
import { ProfileSecuritySettings } from './components/profile-security-settings';
import { useUserProfile } from './hooks/use-user-profile';

export const UserProfilePage: FC = () => {
  const { form, isEditing, setIsEditing, onFinish } = useUserProfile();

  return (
    <div className="space-y-6 md:space-y-8">
      <ProfileHeader />

      <ProfileOverviewCard isEditing={isEditing} onEdit={() => setIsEditing(true)} />

      {isEditing && (
        <ProfileEditForm form={form} onFinish={onFinish} onCancel={() => setIsEditing(false)} />
      )}

      <ProfileSecuritySettings />
    </div>
  );
};
