import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

import {
  Badge,
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  List,
  Modal,
  Select,
  Spin,
  Typography,
} from 'antd';
import {
  BookOutlined,
  DeleteOutlined,
  EditOutlined,
  FileOutlined,
  FolderOpenOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';

import { notificationService } from '@/api/service';
import { classDocumentService, type ClassDocumentDto } from '@/api/service/class-document';
import { FileInput } from '@/components';
import { getMinioUrl } from '@/lib/utils/minio';
import { useAuthStore } from '@/lib/store/auth';

type AttachmentKind = 'image' | 'video' | 'word' | 'unknown';

const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'avif']);
const VIDEO_EXT = new Set(['mp4', 'webm', 'ogv', 'avi', 'mov', 'mkv']);
const WORD_EXT = new Set(['doc', 'docx']);

function detectKind(fileNameOrUrl?: string | null): AttachmentKind {
  const name = (fileNameOrUrl ?? '').split('?')[0];
  const ext = name.includes('.') ? name.split('.').pop()?.toLowerCase() : '';
  if (!ext) return 'unknown';
  if (IMAGE_EXT.has(ext)) return 'image';
  if (VIDEO_EXT.has(ext)) return 'video';
  if (WORD_EXT.has(ext)) return 'word';
  return 'unknown';
}

/** Chuẩn hoá item từ API (camelCase / PascalCase). */
function normalizeClassDocument(raw: any): ClassDocumentDto {
  const id = String(raw?.id ?? raw?.Id ?? '');
  const classIdVal = String(raw?.classId ?? raw?.ClassId ?? '');
  return {
    id,
    classId: classIdVal,
    title: raw?.title ?? raw?.Title,
    description: raw?.description ?? raw?.Description,
    fileUrl: raw?.fileUrl ?? raw?.FileUrl,
    fileName: raw?.fileName ?? raw?.FileName,
    fileContentType: raw?.fileContentType ?? raw?.FileContentType,
  };
}

function assertMediatrSuccess(res: any) {
  const body = res?.data;
  const ok = body?.isSuccess ?? body?.IsSuccess;
  const msg = body?.message ?? body?.Message ?? 'Thao tác thất bại';
  if (ok === false) throw new Error(msg);
}

export const StreamMainContent = ({ classroom, user }: any) => {
  const { Text } = Typography;
  const { classId: classIdFromRoute } = useParams();
  const currentUser = useAuthStore((s) => s.currentUser);
  const classId = String(classroom?.id ?? classroom?.Id ?? classIdFromRoute ?? '').trim();

  const canManage = useMemo(() => {
    if (!classId || !currentUser) return false;
    const uid = String(currentUser.id ?? currentUser.Id ?? '');
    const ownerId = classroom?.ownerId ?? classroom?.OwnerId;
    if (ownerId && String(ownerId) === uid) return true;
    const ownerIds = currentUser.classOwnerIds ?? currentUser.ClassOwnerIds ?? [];
    return Array.isArray(ownerIds) && ownerIds.some((id: any) => String(id) === String(classId));
  }, [classId, currentUser, classroom?.ownerId, classroom?.OwnerId]);

  const [documents, setDocuments] = useState<ClassDocumentDto[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [savingDoc, setSavingDoc] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<ClassDocumentDto | null>(null);
  const [form] = Form.useForm();

  const [attachmentKind, setAttachmentKind] = useState<AttachmentKind>('image');
  const [removeFile, setRemoveFile] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const accept = useMemo(() => {
    if (attachmentKind === 'image') return 'image/*';
    if (attachmentKind === 'video') return 'video/*';
    if (attachmentKind === 'word') return '.doc,.docx';
    return '*/*';
  }, [attachmentKind]);

  const fetchDocs = async () => {
    if (!classId) return;
    try {
      setLoadingDocs(true);
      const res = await classDocumentService.listByClassId(classId);
      const raw: any = res?.data;
      const list =
        raw?.data ??
        raw?.Data ??
        raw?.data?.data ??
        raw?.Data?.data ??
        [];
      setDocuments(
        Array.isArray(list) ? list.map((x: any) => normalizeClassDocument(x)).filter((d) => d.id) : []
      );
    } catch (e: any) {
      notificationService.error(e?.response?.data?.message || 'Không tải được tài liệu');
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    void fetchDocs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classId]);

  const openCreate = () => {
    setEditingDoc(null);
    setRemoveFile(false);
    setSelectedFile(null);
    setAttachmentKind('image');
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (doc: ClassDocumentDto) => {
    setEditingDoc(doc);
    setRemoveFile(false);
    setSelectedFile(null);
    setAttachmentKind(detectKind(doc?.fileUrl ?? doc?.fileName));
    form.setFieldsValue({
      title: doc?.title ?? '',
      description: doc?.description ?? '',
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!classId) return;
    setSavingDoc(true);
    try {
      const values = await form.validateFields();

      if (!editingDoc && !selectedFile) {
        notificationService.warning('Vui lòng chọn file để tải lên.');
        return;
      }

      const fd = new FormData();
      fd.append('classId', classId);
      fd.append('title', values.title ?? '');
      fd.append('description', values.description ?? '');

      fd.append('removeFile', String(editingDoc ? removeFile : false));

      if (selectedFile) {
        if (attachmentKind === 'image') fd.append('imageFile', selectedFile);
        else if (attachmentKind === 'video') fd.append('videoFile', selectedFile);
        else if (attachmentKind === 'word') fd.append('wordFile', selectedFile);
        else fd.append('wordFile', selectedFile); // fallback
      }

      if (editingDoc) {
        const res = await classDocumentService.update(editingDoc.id, fd);
        assertMediatrSuccess(res);
        notificationService.success('Cập nhật tài liệu thành công');
      } else {
        const res = await classDocumentService.create(fd);
        assertMediatrSuccess(res);
        notificationService.success('Tải lên tài liệu thành công');
      }

      setModalOpen(false);
      setEditingDoc(null);
      setSelectedFile(null);
      setRemoveFile(false);
      await fetchDocs();
    } catch (e: any) {
      const apiMsg = e?.response?.data?.message ?? e?.response?.data?.Message;
      notificationService.error(apiMsg || e?.message || 'Lưu tài liệu thất bại');
    } finally {
      setSavingDoc(false);
    }
  };

  const handleDelete = async (doc: ClassDocumentDto) => {
    try {
      const res = await classDocumentService.delete(doc.id);
      assertMediatrSuccess(res);
      notificationService.success('Xóa tài liệu thành công');
      await fetchDocs();
    } catch (e: any) {
      notificationService.error(e?.response?.data?.message || 'Xóa tài liệu thất bại');
    }
  };

  const currentUrl = editingDoc?.fileUrl ? getMinioUrl(editingDoc.fileUrl) : undefined;

  return (
    <div className="lg:col-span-4 space-y-5">
      <Card
        className="!rounded-3xl !border-2 !border-violet-200/60 overflow-hidden"
        bodyStyle={{ padding: 20 }}
        style={{ background: 'linear-gradient(180deg, #f5f3ff 0%, #ede9fe 100%)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Typography.Title level={4} className="!mb-1 !text-violet-800" style={{ fontFamily: "'Nunito', sans-serif" }}>
              <span className="inline-flex items-center gap-2">
                <BookOutlined />
                Tài liệu lớp học
              </span>
            </Typography.Title>
            <Text className="text-violet-600/80">Quản lý tài liệu và chia sẻ nhanh cho học viên</Text>
          </div>
          <Badge count={documents.length} color="#8b5cf6" className="!rounded-full" />
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        {canManage ? (
          <Button
            type="primary"
            className="!rounded-full !px-6 !h-11 font-semibold"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', border: 'none' }}
            icon={<PlusOutlined />}
            onClick={openCreate}
          >
            Tải lên tài liệu
          </Button>
        ) : (
          <Button type="primary" className="!rounded-full !px-6 !h-11" icon={<FileOutlined />} disabled>
            Tài liệu lớp học
          </Button>
        )}

        <Button
          className="!rounded-full !px-5 !h-11 font-medium"
          icon={<ReloadOutlined />}
          onClick={() => void fetchDocs()}
        >
          Làm mới
        </Button>
      </div>

      <Card
        className="!rounded-3xl overflow-hidden !border-2 !border-sky-200/60 shadow-md"
        bodyStyle={{ padding: 24 }}
        style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <Typography.Title level={4} className="!mb-1 !text-sky-800" style={{ fontFamily: "'Nunito', sans-serif" }}>
              <span className="inline-flex items-center gap-2">
                <FolderOpenOutlined />
                Tài liệu lớp học
              </span>
            </Typography.Title>
            <Text className="text-sky-600/80">{documents.length} tài liệu</Text>
          </div>
        </div>

        {loadingDocs ? (
          <div className="py-8 flex justify-center">
            <Spin />
          </div>
        ) : (
          <List
            itemLayout="vertical"
            dataSource={documents}
            locale={{ emptyText: 'Chưa có tài liệu.' }}
            renderItem={(item) => {
              const fileUrl = item?.fileUrl ? getMinioUrl(item.fileUrl) : undefined;
              return (
                <List.Item style={{ padding: '12px 0' }}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0 rounded-2xl border-2 border-sky-200/50 bg-white/80 p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2">
                        <Typography.Text strong className="truncate">
                          {item.title || 'Không có tiêu đề'}
                        </Typography.Text>
                      </div>
                      {item.description ? (
                        <div className="text-gray-600 text-sm mt-1">{item.description}</div>
                      ) : null}

                      <div className="mt-3">
                        <FileInput disabled currentUrl={fileUrl} accept="*/*" />
                      </div>
                    </div>

                    {canManage && (
                      <div className="flex flex-col gap-2 min-w-[86px]">
                        <Button
                          size="small"
                          icon={<EditOutlined />}
                          onClick={() => openEdit(item)}
                        >
                          Sửa
                        </Button>
                        <Button
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => void handleDelete(item)}
                        >
                          Xóa
                        </Button>
                      </div>
                    )}
                  </div>
                </List.Item>
              );
            }}
          />
        )}
      </Card>

      {/* Upload modal */}
      <Modal
        title={editingDoc ? 'Sửa tài liệu' : 'Tải lên tài liệu'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSave}
        okText={editingDoc ? 'Cập nhật' : 'Tải lên'}
        confirmLoading={savingDoc}
        width={760}
      >
        <Form form={form} layout="vertical" initialValues={{ title: '', description: '' }}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
            <Input placeholder="Nhập tiêu đề tài liệu" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả ngắn (tuỳ chọn)" />
          </Form.Item>

          {editingDoc && (
            <Form.Item>
              <Checkbox checked={removeFile} onChange={(e) => setRemoveFile(e.target.checked)}>
                Xóa file hiện tại
              </Checkbox>
            </Form.Item>
          )}

          <Form.Item label="Loại tài liệu" required>
            <Select
              value={attachmentKind}
              onChange={(v) => setAttachmentKind(v)}
              options={[
                { value: 'image', label: 'Ảnh' },
                { value: 'video', label: 'Video' },
                { value: 'word', label: 'Word (doc/docx)' },
              ]}
            />
          </Form.Item>

          <Form.Item label="Chọn file">
            <FileInput
              currentUrl={currentUrl}
              accept={accept}
              onFileChange={(f) => setSelectedFile(f)}
              hint="Ảnh/Video/Word (tùy loại bạn chọn)"
            />
          </Form.Item>

          <div className="text-gray-500 text-xs">
            Lưu ý: nếu bạn không chọn file mới khi đang sửa, hệ thống sẽ giữ nguyên file hiện tại (trừ khi bạn bật “Xóa file hiện tại”).
          </div>
        </Form>
      </Modal>
    </div>
  );
};
