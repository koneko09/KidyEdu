import { Button, Typography } from 'antd';
import { RocketOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

export const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-40 px-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <div className="max-w-4xl mx-auto text-center text-white">
        <Title level={2} className="text-5xl font-bold mb-6 text-white">
          Sẵn sàng dạy tiếng Anh vui hơn?
        </Title>
        <Paragraph className="text-xl mb-10 text-blue-100">
          Tham gia hàng nghìn giáo viên tiếng Anh tiểu học đang dùng ClassHub để các em học vui và
          hiệu quả hơn
        </Paragraph>
        <Button
          size="large"
          onClick={() => navigate('/login')}
          className="h-16 px-12 text-lg font-bold bg-white text-blue-600 border-0 hover:bg-gray-100 hover:scale-105 shadow-2xl transition-all duration-300"
          icon={<RocketOutlined className="text-xl" />}
        >
          Dùng Thử Miễn Phí Ngay
        </Button>
        <div className="mt-6 text-blue-100 text-sm">
          ✓ Không cần thẻ tín dụng • ✓ Thiết lập trong 2 phút • ✓ Hủy bất cứ lúc nào
        </div>
      </div>
    </section>
  );
};
