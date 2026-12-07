import { useDamages } from '@/features/damages/hooks/useDamages';
import { useDamageFilter } from '@/features/damages/hooks/useDamageFilter';
import { DamagesTable } from '@/features/damages/ui/DamagesTable';
import { useDistrictFilter } from '@/features/permissions/hooks/useDistrictFilter';
import { ExportTableButton } from '@/widgets/table-toolbar/ExportTableButton';
import { PageHeader, PageToolbar } from '@/shared/ui';

export const DamageArchivePage = () => {
  const query = useDamages(true);
  const districtData = useDistrictFilter(query.data);
  const { filtered, toolbar } = useDamageFilter(districtData);
  return (
    <>
      <PageHeader title="Архив повреждений" />
      <PageToolbar>
        <ExportTableButton entityType="damages" archived fileName="Архив-повреждений.xlsx" />
      </PageToolbar>
      {toolbar}
      <DamagesTable data={filtered} isLoading={query.isLoading} isError={query.isError} />
    </>
  );
};
