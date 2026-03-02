import { Button, Card } from 'antd';
import { SECURITY_SETTINGS } from '../constants';

export const ProfileSecuritySettings = () => (
  <Card className="shadow-lg rounded-lg">
    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Cài đặt bảo mật</h2>

    <div className="space-y-4">
      {SECURITY_SETTINGS.map((item: any) => (
        <div
          key={item.title}
          className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gray-50 rounded-lg gap-4"
        >
          <div>
            <div className="font-medium text-gray-900">{item.title}</div>
            <div className="text-sm text-gray-600">{item.description}</div>
          </div>
          <Button type="default" size="large" className="md:w-auto w-full">
            {item.actionText}
          </Button>
        </div>
      ))}
    </div>
  </Card>
);
