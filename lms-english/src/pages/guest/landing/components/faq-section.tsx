import { Collapse, Typography, Tag } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const faqs = [
  {
    key: '1',
    label: 'ClassHub có miễn phí không?',
    children: (
      <Paragraph className="text-gray-700">
        Có! Bạn có thể dùng miễn phí với tối đa 3 lớp học và 50 học sinh. Không cần thẻ tín dụng,
        không cần cam kết gì. Khi cần thêm tính năng thì nâng cấp.
      </Paragraph>
    ),
  },
  {
    key: '2',
    label: 'Tôi có cần biết công nghệ để sử dụng không?',
    children: (
      <Paragraph className="text-gray-700">
        Hoàn toàn không! ClassHub được thiết kế để ai cũng dùng được. Chỉ cần biết dùng điện thoại
        hoặc máy tính là đủ. Học sinh lớp 6 cũng dùng được.
      </Paragraph>
    ),
  },
  {
    key: '3',
    label: 'Các em tiểu học có thích học bằng ClassHub không?',
    children: (
      <Paragraph className="text-gray-700">
        Các em rất thích! Quiz giống như game, ai nhanh nhất sẽ được điểm cao. Có huy hiệu thưởng,
        có bảng xếp hạng. Các em tranh nhau làm bài để được sao vàng.
      </Paragraph>
    ),
  },
  {
    key: '4',
    label: 'Tôi có thể dùng trên điện thoại không?',
    children: (
      <Paragraph className="text-gray-700">
        Được ạ! ClassHub hoạt động tốt trên điện thoại, máy tính bảng và laptop. Học sinh có thể làm
        bài mọi lúc mọi nơi. Giáo viên có thể chấm bài ngay trên điện thoại.
      </Paragraph>
    ),
  },
  {
    key: '5',
    label: 'Phụ huynh có xem được tiến độ con không?',
    children: (
      <Paragraph className="text-gray-700">
        Có! Phụ huynh được cấp tài khoản riêng để xem tiến độ học tập, điểm số, tình trạng vắng mặt
        của con. Nhận thông báo tự động khi có bài tập mới.
      </Paragraph>
    ),
  },
  {
    key: '6',
    label: 'Tôi có thể hủy bất cứ lúc nào không?',
    children: (
      <Paragraph className="text-gray-700">
        Được! Không có hợp đồng ràng buộc. Bạn có thể hủy bất cứ lúc nào. Nếu hủy, dữ liệu của bạn
        vẫn được lưu trong 30 ngày để bạn có thể quay lại.
      </Paragraph>
    ),
  },
  {
    key: '7',
    label: 'Dữ liệu có an toàn không?',
    children: (
      <Paragraph className="text-gray-700">
        An toàn tuyệt đối! Dữ liệu được mã hóa, sao lưu tự động hàng ngày. Chỉ giáo viên và người
        được phân quyền mới xem được thông tin lớp học.
      </Paragraph>
    ),
  },
  {
    key: '8',
    label: 'Tôi cần đào tạo để sử dụng không?',
    children: (
      <Paragraph className="text-gray-700">
        Không cần! Giao diện rất trực quan. Có video hướng dẫn ngắn 2-3 phút. Hầu hết giáo viên tự
        mày mò được trong 10 phút. Nếu cần hỗ trợ, chúng tôi luôn sẵn sàng.
      </Paragraph>
    ),
  },
];

export const FAQSection = () => {
  return (
    <section className="py-40 px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Tag icon={<QuestionCircleOutlined />} color="blue" className="mb-4">
            Câu Hỏi Thường Gặp
          </Tag>
          <Title level={2} className="text-4xl font-bold mb-4">
            Còn thắc mắc? Chúng tôi giải đáp
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
            Những câu hỏi mà giáo viên thường hỏi trước khi bắt đầu
          </Paragraph>
        </div>

        <Collapse
          items={faqs}
          defaultActiveKey={['1']}
          size="large"
          className="bg-white"
          expandIconPosition="end"
        />

        <div className="mt-12 text-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <Title level={4} className="mb-2">
            Vẫn còn câu hỏi?
          </Title>
          <Paragraph className="text-gray-600 mb-4">
            Liên hệ với chúng tôi qua email <strong>support@classhub.vn</strong> hoặc gọi{' '}
            <strong>1900 xxxx</strong>
          </Paragraph>
          <Paragraph className="text-sm text-gray-500">
            Chúng tôi phản hồi trong vòng 24 giờ (thường là nhanh hơn nhiều!)
          </Paragraph>
        </div>
      </div>
    </section>
  );
};
