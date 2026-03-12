/**
 * Tạo URL công khai để hiển thị trực tiếp file từ MinIO (bucket đã có public-read policy).
 * avatar lưu DB dạng: "lms-english/lms/english/{userId}/avatar/avatar.jpg" (bucketName/objectName)
 */
export const getMinioUrl = (avatar?: string | null): string | undefined => {
  if (!avatar) return undefined;
  const base = import.meta.env.VITE_MINIO_URL ?? 'http://localhost:9000';
  return `${base}/${avatar}`;
};
