import { useEffect, type FC } from 'react';

import { useAuthStore } from '@/lib/store/auth';

import { JoinCodePanel } from './components/join-code-panel';
import { StreamMainContent } from './components/stream-main-content';
import { useStreamTab } from './hooks/use-stream-tab';

interface StreamTabProps {
  classroom: any;
  onClassroomUpdate?: () => Promise<void>;
}

export const StreamTab: FC<StreamTabProps> = ({ classroom, onClassroomUpdate }) => {
  const user = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const { menuItems } = useStreamTab({ classroom, onClassroomUpdate });

  useEffect(() => {
    void getCurrentUser();
  }, [getCurrentUser]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <JoinCodePanel joinCode={classroom?.joinCode} menuItems={menuItems} />
      <StreamMainContent classroom={classroom} user={user} />
    </div>
  );
};
