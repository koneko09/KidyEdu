import { Avatar, Button, Card, Statistic, Tag } from 'antd';
import {
  BookOutlined,
  CameraOutlined,
  EditOutlined,
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PROFILE_ACTIVITY_STATS, PROFILE_DISPLAY_INFO, PROFILE_TOP_STATS } from '../constants';

export const ProfileOverviewCard = ({ isEditing, onEdit }: any) => (
  <Card className="shadow-lg rounded-lg">
    <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6 pb-6 border-b">
      <div className="flex flex-col items-center gap-4">
        <Avatar size={120} icon={<UserOutlined />} className="bg-blue-500" />
        <Button icon={<CameraOutlined />} size="large" className="w-40">
          Đổi ảnh
        </Button>
      </div>

      <div className="flex-1">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          {PROFILE_DISPLAY_INFO.fullName}
        </h2>
        <p className="text-gray-600 text-base md:text-lg mb-4">{PROFILE_DISPLAY_INFO.role}</p>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <MailOutlined className="text-blue-500" />
            <span className="text-sm md:text-base">{PROFILE_DISPLAY_INFO.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <PhoneOutlined className="text-blue-500" />
            <span className="text-sm md:text-base">{PROFILE_DISPLAY_INFO.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <EnvironmentOutlined className="text-blue-500" />
            <span className="text-sm md:text-base">{PROFILE_DISPLAY_INFO.location}</span>
          </div>
        </div>

        {!isEditing && (
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="large"
            onClick={onEdit}
            className="mt-6"
          >
            Chỉnh sửa hồ sơ
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
        {PROFILE_TOP_STATS.map((item: any) => (
          <Card
            key={item.title}
            className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg"
          >
            <Statistic
              title={<span className="text-xs md:text-sm text-gray-600">{item.title}</span>}
              value={item.value}
              valueStyle={{ color: item.color, fontSize: '24px', fontWeight: 'bold' }}
              suffix={item.suffix}
              prefix={
                item.icon === 'book' ? (
                  <BookOutlined className="mr-2" />
                ) : (
                  <TrophyOutlined className="mr-2" />
                )
              }
            />
          </Card>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {PROFILE_ACTIVITY_STATS.map((item: any) => (
        <div key={item.title} className={`p-4 rounded-lg ${item.bgColor}`}>
          <div className="text-xs md:text-sm text-gray-600 mb-2">{item.title}</div>
          <div className={`text-2xl font-bold mb-2 ${item.textColor}`}>{item.value}</div>
          <Tag color={item.tagColor} className="rounded-full">
            {item.tagText}
          </Tag>
        </div>
      ))}
    </div>
  </Card>
);
