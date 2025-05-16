import { Table, Input } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';

interface GenericTableProps<T> {
  columns: ColumnsType<T>;
  dataSource: T[];
  rowKey: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  pageSize?: number;
}

const GenericTable = <T extends object>({
  columns,
  dataSource,
  rowKey,
  searchable = false,
  searchPlaceholder = 'Cerca...',
  pageSize = 8,
}: GenericTableProps<T>) => {
  const [search, setSearch] = useState<string>('');

  const filteredData = dataSource.filter((record) =>
    JSON.stringify(record).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {searchable && (
        <Input.Search
          placeholder={searchPlaceholder}
          allowClear
          style={{ width: '100%', maxWidth: 400, marginBottom: 16 }}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      <Table
        rowKey={rowKey}
        columns={columns}
        dataSource={searchable ? filteredData : dataSource}
        pagination={{ pageSize }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default GenericTable;
