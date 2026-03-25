import { useEffect, useMemo, useState } from 'react';
import { Button, Collapse, Empty, Pagination, Tag } from 'antd';
import { DownOutlined } from '@ant-design/icons';

export function QuestionsContent({
  questions,
  groupedCollapseSections,
  requestSnapshot,
  totalRow,
  handlePageChange,
}: any) {
  const groupKeys = useMemo(
    () => (groupedCollapseSections || []).map((section: any) => String(section.key)),
    [groupedCollapseSections]
  );
  const [activeGroupKeys, setActiveGroupKeys] = useState<string[]>(groupKeys);

  useEffect(() => {
    setActiveGroupKeys(groupKeys);
  }, [groupKeys]);

  if (questions.length === 0) {
    return <Empty description={'Chưa có câu hỏi'} />;
  }

  const groupItems = (groupedCollapseSections || []).map((section: any) => ({
    key: String(section.key),
    label: (
      <div className="flex items-center justify-between w-full pr-2">
        <div className="font-semibold text-gray-800">{section.title}</div>
        <div className="flex items-center gap-2">
          <Tag color={section.color}>Mức độ {section.title.toLowerCase()}</Tag>
          <span className="text-sm text-gray-500">{section.count} câu hỏi</span>
        </div>
      </div>
    ),
    children: <Collapse items={section.items} />,
  }));

  return (
    <div>
      <div className="flex items-center justify-end mb-3 gap-2">
        <Button size="small" onClick={() => setActiveGroupKeys(groupKeys)}>
          Mở rộng tất cả
        </Button>
        <Button size="small" onClick={() => setActiveGroupKeys([])}>
          Thu gọn tất cả
        </Button>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
        <Collapse
          bordered={false}
          expandIcon={({ isActive }) => (
            <DownOutlined className={`transition-transform ${isActive ? 'rotate-180' : ''}`} />
          )}
          items={groupItems}
          activeKey={activeGroupKeys}
          onChange={(keys) => setActiveGroupKeys((keys as string[]) || [])}
        />
      </div>
      <div className="flex justify-end mt-4 ">
        <Pagination
          current={requestSnapshot.pageIndex || 1}
          pageSize={requestSnapshot.pageSize || 20}
          total={totalRow}
          showSizeChanger
          pageSizeOptions={['10', '20', '50', '100']}
          showTotal={(total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
}
