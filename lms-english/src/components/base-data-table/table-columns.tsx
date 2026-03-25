import { Button, Space } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import type { ReactNode } from 'react';

interface ActionColumnOptions {
  visibleView: boolean;
  visibleEdit: boolean;
  visibleDelete: boolean;
  onView: (record: any) => void;
  onEdit: (record: any) => void;
  onDelete: (record: any) => void;
  extraAction?: (record: any) => ReactNode;
}

export function buildSttColumn(pageIndex: number, pageSize: number): ColumnType<any> {
  return {
    title: 'STT',
    key: 'stt',
    width: 60,
    align: 'center',
    render: (_: any, __: any, index: number) => (pageIndex - 1) * pageSize + index + 1,
  };
}

export function buildActionColumn({
  visibleView,
  visibleEdit,
  visibleDelete,
  onView,
  onEdit,
  onDelete,
  extraAction,
}: ActionColumnOptions): ColumnType<any> {
  return {
    title: 'Thao tác',
    key: 'action',
    fixed: 'right',
    width: 180,
    align: 'center',
    render: (_: any, record: any) => (
      <Space size="small">
        {visibleView && (
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => onView(record)}
            title="Xem chi tiết"
          />
        )}
        {visibleEdit && (
          <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(record)} title="Sửa" />
        )}
        {visibleDelete && (
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
            title="Xóa"
          />
        )}
        {extraAction?.(record)}
      </Space>
    ),
  };
}
