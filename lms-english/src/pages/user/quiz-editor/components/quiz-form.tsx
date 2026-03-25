import { QuizSessionMode, QuizSessionStartMode } from '@/lib/enums';
import { Checkbox, DatePicker, Form, Input, Select, Typography } from 'antd';

const { Text } = Typography;

const QUIZ_MODE_OPTIONS = [
  { value: QuizSessionMode.LIVE, label: 'Trực tiếp (Live)' },
  { value: QuizSessionMode.PRACTICE, label: 'Tự luyện (Practice)' },
];

const START_MODE_OPTIONS = [
  { value: QuizSessionStartMode.MANUAL, label: 'Thủ công (host bấm Start)' },
  { value: QuizSessionStartMode.AUTO, label: 'Tự động theo lịch' },
];

interface QuizFormProps {
  form: any;
  isView: boolean;
  entityName?: string;
}

export const QuizForm = ({ form, isView, entityName = 'quiz' }: QuizFormProps) => {
  const startMode = Form.useWatch('startMode', form);

  return (
    <Form
      form={form}
      layout="vertical"
      disabled={isView}
      initialValues={{
        mode: 0,
        startMode: 0,
        allowLateJoin: false,
      }}
    >
      {/* ── Thông tin cơ bản ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="title"
          label={`Tiêu đề ${entityName}`}
          rules={[{ required: true, message: `Vui lòng nhập tiêu đề ${entityName}` }]}
          className="md:col-span-2"
        >
          <Input placeholder={`Nhập tiêu đề ${entityName}`} />
        </Form.Item>

        <Form.Item name="description" label="Mô tả (tuỳ chọn)" className="md:col-span-2">
          <Input.TextArea rows={2} placeholder={`Mô tả ngắn về nội dung ${entityName}`} />
        </Form.Item>

        <Form.Item name="mode" label="Chế độ phòng">
          <Select options={QUIZ_MODE_OPTIONS} placeholder="Chọn chế độ" />
        </Form.Item>

        <Form.Item name="startMode" label="Cách bắt đầu">
          <Select options={START_MODE_OPTIONS} placeholder="Chọn cách bắt đầu" />
        </Form.Item>

        {startMode === QuizSessionStartMode.AUTO && (
          <>
            <Form.Item
              name="scheduledStartAt"
              label="Thời điểm bắt đầu tự động"
              rules={[{ required: true, message: 'Vui lòng chọn thời gian bắt đầu' }]}
              className="md:col-span-2"
            >
              <DatePicker
                showTime
                format="DD/MM/YYYY HH:mm"
                placeholder={`Chọn ngày giờ bắt đầu ${entityName}`}
                className="w-full"
                onChange={() => {
                  form.validateFields(['lobbyOpenAt', 'joinCloseAt']);
                }}
              />
            </Form.Item>

            <Form.Item
              name="lobbyOpenAt"
              label={
                <span>
                  Mở phòng chờ lúc{' '}
                  <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>
                    (tuỳ chọn – học viên vào trước giờ quiz)
                  </Text>
                </span>
              }
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value) return Promise.resolve();
                    const scheduled = getFieldValue('scheduledStartAt');
                    if (scheduled && value.isSameOrAfter(scheduled)) {
                      return Promise.reject('Thời điểm mở phòng chờ phải trước giờ bắt đầu');
                    }
                    const joinClose = getFieldValue('joinCloseAt');
                    if (joinClose && value.isSameOrAfter(joinClose)) {
                      return Promise.reject('Thời điểm mở phòng chờ phải trước giờ đóng tham gia');
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <DatePicker
                showTime
                format="DD/MM/YYYY HH:mm"
                placeholder="Chọn thời điểm mở lobby"
                className="w-full"
                onChange={() => {
                  form.validateFields(['joinCloseAt']);
                }}
              />
            </Form.Item>

            <Form.Item
              name="joinCloseAt"
              label={
                <span>
                  Đóng tham gia lúc{' '}
                  <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>
                    (tuỳ chọn – sau giờ này không ai vào được)
                  </Text>
                </span>
              }
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value) return Promise.resolve();
                    const scheduled = getFieldValue('scheduledStartAt');
                    if (scheduled && value.isAfter(scheduled)) {
                      return Promise.reject(
                        'Thời điểm đóng tham gia phải trước hoặc bằng giờ bắt đầu'
                      );
                    }
                    const lobbyOpen = getFieldValue('lobbyOpenAt');
                    if (lobbyOpen && value.isSameOrBefore(lobbyOpen)) {
                      return Promise.reject('Thời điểm đóng tham gia phải sau giờ mở phòng chờ');
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <DatePicker
                showTime
                format="DD/MM/YYYY HH:mm"
                placeholder="Chọn thời điểm đóng tham gia"
                className="w-full"
                onChange={() => {
                  form.validateFields(['lobbyOpenAt']);
                }}
              />
            </Form.Item>
          </>
        )}
      </div>

      <Form.Item name="allowLateJoin" valuePropName="checked" className="!mb-0 mt-2">
        <Checkbox>Cho phép học viên vào phòng sau khi {entityName} đã bắt đầu</Checkbox>
      </Form.Item>
    </Form>
  );
};
