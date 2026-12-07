import { useMemo, useState } from 'react';
import type { Damage } from '@/entities';
import { inDateRange } from '@/shared/lib/date-range';
import { DateRangeFilter } from '@/widgets/table-toolbar/DateRangeFilter';
import { TableToolbar } from '@/widgets/table-toolbar/TableToolbar';

export const useDamageFilter = (data: Damage[]) => {
  const [search, setSearch] = useState('');
  const [detectedFrom, setDetectedFrom] = useState('');
  const [detectedTo, setDetectedTo] = useState('');
  const [fixedFrom, setFixedFrom] = useState('');
  const [fixedTo, setFixedTo] = useState('');

  const filtered = useMemo(
    () => data.filter((item) => (
      `${item.address} ${item.orderNumber}`.toLowerCase().includes(search.toLowerCase())
      && inDateRange(item.detectedAt, detectedFrom, detectedTo)
      && inDateRange(item.fixedAt, fixedFrom, fixedTo)
    )),
    [data, search, detectedFrom, detectedTo, fixedFrom, fixedTo],
  );

  const toolbar = (
    <TableToolbar search={search} onSearch={setSearch}>
      <DateRangeFilter label="Обнаружено" from={detectedFrom} to={detectedTo} onFrom={setDetectedFrom} onTo={setDetectedTo} />
      <DateRangeFilter label="Устранено" from={fixedFrom} to={fixedTo} onFrom={setFixedFrom} onTo={setFixedTo} />
    </TableToolbar>
  );

  return { filtered, toolbar };
};
