export const PROFILE_DISPLAY_INFO = {
  fullName: 'Nguyễn Văn A',
  role: 'Học viên tiếng Anh',
  email: 'nguyenvana@gmail.com',
  phone: '+84 123 456 789',
  location: 'Hà Nội, Việt Nam',
};

export const PROFILE_INITIAL_VALUES = {
  fullName: 'Nguyễn Văn A',
  email: 'nguyenvana@gmail.com',
  phone: '+84 123 456 789',
  address: 'Hà Nội',
  country: 'Việt Nam',
  dateOfBirth: '1995-05-15',
  bio: 'Tôi là một học viên tiếng Anh đầy nhiệt huyết',
};

export const PROFILE_TOP_STATS = [
  {
    title: 'Khóa học',
    value: 3,
    color: '#1890ff',
    icon: 'book',
  },
  {
    title: 'Điểm trung bình',
    value: 8.7,
    color: '#52c41a',
    suffix: '/10',
    icon: 'trophy',
  },
];

export const PROFILE_ACTIVITY_STATS = [
  {
    title: 'Khóa học đang học',
    value: 2,
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    tagColor: 'blue',
    tagText: 'Hoạt động',
  },
  {
    title: 'Khóa học hoàn thành',
    value: 1,
    textColor: 'text-green-600',
    bgColor: 'bg-green-50',
    tagColor: 'green',
    tagText: 'Thành công',
  },
  {
    title: 'Bài tập chờ nộp',
    value: 2,
    textColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    tagColor: 'orange',
    tagText: 'Cần xử lý',
  },
  {
    title: 'Ngày tham gia',
    value: 45,
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    tagColor: 'purple',
    tagText: 'Ngày',
  },
];

export const COUNTRY_OPTIONS = [
  { label: 'Việt Nam', value: 'Việt Nam' },
  { label: 'Thái Lan', value: 'Thái Lan' },
  { label: 'Lào', value: 'Lào' },
  { label: 'Campuchia', value: 'Campuchia' },
];

export const SECURITY_SETTINGS = [
  {
    title: 'Thay đổi mật khẩu',
    description: 'Cập nhật mật khẩu tài khoản của bạn',
    actionText: 'Thay đổi',
  },
  {
    title: 'Xác thực hai yếu tố',
    description: 'Bảo vệ tài khoản của bạn bằng 2FA',
    actionText: 'Kích hoạt',
  },
  {
    title: 'Quản lý phiên đăng nhập',
    description: 'Xem tất cả các phiên đang hoạt động',
    actionText: 'Quản lý',
  },
];
