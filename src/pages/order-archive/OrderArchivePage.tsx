import { useOrders } from '@/features/orders/hooks/useOrders';
import { useOrderFilter } from '@/features/orders/hooks/useOrderFilter';
import { OrdersTable } from '@/features/orders/ui/OrdersTable';
import { useDistrictFilter } from '@/features/permissions/hooks/useDistrictFilter';
import { ExportTableButton } from '@/widgets/table-toolbar/ExportTableButton';
import { PageHeader, PageToolbar } from '@/shared/ui';

export const OrderArchivePage = () => {
  const query = useOrders(true);
  const districtData = useDistrictFilter(query.data);
  const { filtered, toolbar } = useOrderFilter(districtData);
  return (
    <>
      <PageHeader title="Архив ордеров" />
      <PageToolbar>
        <ExportTableButton entityType="orders" archived fileName="Архив-ордеров.xlsx" />
      </PageToolbar>
      {toolbar}
      <OrdersTable data={filtered} isLoading={query.isLoading} isError={query.isError} />
    </>
  );
};
