import { type FC } from 'react';
import { useLoaderData } from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { useMeetingRoom } from './hooks/use-meeting-room';

export const UserMeetingPage: FC = () => {
  const domain = import.meta.env.VITE_JITSI_DOMAIN?.trim();
  const lesson = useLoaderData() as any;
  const { jitsiUserInfo, handleJoinAttendance, handleLeaveAttendance, handleEndLesson } =
    useMeetingRoom();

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
