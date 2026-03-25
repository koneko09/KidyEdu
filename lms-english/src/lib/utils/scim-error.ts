/**
 * WSO2 SCIM trả lỗi trong body JSON; backend có thể nối vào message dạng:
 * "Create SCIM user failed: BadRequest, {...\"detail\":\"20035 - ...\"}"
 */
export function parseScimErrorToVietnamese(raw: string | undefined | null): string {
  if (!raw) return 'Đăng ký thất bại';

  const idx = raw.indexOf('{');
  if (idx === -1) return raw;

  try {
    const jsonPart = raw.slice(idx);
    const parsed = JSON.parse(jsonPart) as { detail?: string };
    const detail = parsed?.detail;
    if (!detail) return raw;

    const d = detail.toLowerCase();

    if (d.includes('upper case') || d.includes('uppercase'))
      return 'Mật khẩu phải có ít nhất 1 chữ in hoa (A–Z), theo yêu cầu của hệ thống đăng nhập.';
    if (d.includes('lower case') || d.includes('lowercase'))
      return 'Mật khẩu phải có ít nhất 1 chữ thường (a–z).';
    if (d.includes('numeric') || d.includes('digit') || d.includes('number'))
      return 'Mật khẩu phải có ít nhất 1 chữ số (0–9).';
    if (d.includes('special'))
      return 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt (ví dụ: !@#$%).';
    if (d.includes('length') || d.includes('least') && d.includes('character'))
      return 'Mật khẩu không đủ độ dài hoặc không đạt quy tắc độ phức tạp.';

    return detail.replace(/^\d+\s*-\s*/, '').trim() || raw;
  } catch {
    return raw;
  }
}
