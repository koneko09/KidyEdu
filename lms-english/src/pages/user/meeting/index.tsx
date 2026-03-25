import { type FC, useEffect, useMemo, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { useMeetingRoom } from './hooks/use-meeting-room';

export const UserMeetingPage: FC = () => {
  const domain = import.meta.env.VITE_JITSI_DOMAIN?.trim()?.replace(/^https?:\/\//, '');
  const lesson = useLoaderData() as any;
  const { jitsiUserInfo, handleJoinAttendance, handleLeaveAttendance, handleEndLesson } =
    useMeetingRoom();
  const [isCheckingJitsi, setIsCheckingJitsi] = useState(true);
  const [jitsiCheckError, setJitsiCheckError] = useState<string | null>(null);

  const jitsiScriptUrl = useMemo(() => {
    if (!domain) {
      return '';
    }
    return `https://${domain}/external_api.js`;
  }, [domain]);

  useEffect(() => {
    if (!domain) {
      setIsCheckingJitsi(false);
      setJitsiCheckError('Thiếu cấu hình domain Jitsi');
      return;
    }

    let cancelled = false;
    const script = document.createElement('script');
    script.src = jitsiScriptUrl;
    script.async = true;

    const cleanup = () => {
      script.onload = null;
      script.onerror = null;
    };

    script.onload = () => {
      if (cancelled) {
        return;
      }
      setJitsiCheckError(null);
      setIsCheckingJitsi(false);
      cleanup();
    };

    script.onerror = () => {
      if (cancelled) {
        return;
      }
      setJitsiCheckError('Không tải được Jitsi script');
      setIsCheckingJitsi(false);
      cleanup();
    };

    document.head.appendChild(script);

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [domain, jitsiScriptUrl]);

  if (!domain || !lesson?.roomCode) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-center p-6">
        <div>
          <p className="text-lg font-semibold text-gray-700">Không thể mở phòng học trực tuyến</p>
          <p className="text-gray-500 mt-2">Thiếu cấu hình Jitsi hoặc mã phòng học không hợp lệ.</p>
        </div>
      </div>
    );
  }

  if (isCheckingJitsi) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-center p-6">
        <div>
          <p className="text-lg font-semibold text-gray-700">Đang kết nối phòng học trực tuyến...</p>
          <p className="text-gray-500 mt-2">Vui lòng chờ trong giây lát.</p>
        </div>
      </div>
    );
  }

  if (jitsiCheckError) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-center p-6">
        <div>
          <p className="text-lg font-semibold text-gray-700">Không thể mở phòng Jitsi</p>
          <p className="text-gray-500 mt-2">
            Hãy mở <a className="text-blue-600 underline" href={`https://${domain}`} target="_blank" rel="noreferrer">https://{domain}</a>{' '}
            và chấp nhận chứng chỉ HTTPS trên trình duyệt, sau đó tải lại trang học.
          </p>
        </div>
      </div>
    );
  }

  return (
    <JitsiMeeting
      domain={domain}
      roomName={lesson?.roomCode}
      userInfo={jitsiUserInfo}
      onApiReady={(externalApi: any) => {
        externalApi?.addListener?.('videoConferenceJoined', handleJoinAttendance);
        externalApi?.addListener?.('videoConferenceLeft', handleLeaveAttendance);
        externalApi?.addListener?.('readyToClose', handleEndLesson);
      }}
      configOverwrite={{
        startWithAudioMuted: true,
        startWithVideoMuted: true,
        prejoinPageEnabled: false,
      }}
      interfaceConfigOverwrite={{
        DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
      }}
      getIFrameRef={(iframeRef) => {
        iframeRef.style.height = '100vh';
        iframeRef.style.width = '100%';
      }}
    />
  );
};

export default UserMeetingPage;
