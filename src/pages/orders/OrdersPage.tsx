import { Link } from 'react-router-dom';
import { useOrders } from '@/features/orders/hooks/useOrders';
import { useOrderFilter } from '@/features/orders/hooks/useOrderFilter';
import { OrdersTable } from '@/features/orders/ui/OrdersTable';
import { useDistrictFilter } from '@/features/permissions/hooks/useDistrictFilter';
import { ExportTableButton } from '@/widgets/table-toolbar/ExportTableButton';
import { Button, PageHeader, PageToolbar } from '@/shared/ui';

export const OrdersPage = () => {
  const query = useOrders(false);
  const districtData = useDistrictFilter(query.data);
  const { filtered, toolbar } = useOrderFilter(districtData);

  return (
    <>
      <PageHeader title="Ордера" />
      <PageToolbar>
        <Button variant="secondary"><Link to="/orders/archive">Архив ордеров</Link></Button>
        <ExportTableButton entityType="orders" fileName="Ордера.xlsx" />
      </PageToolbar>
      {toolbar}
      <OrdersTable data={filtered} isLoading={query.isLoading} isError={query.isError} />
    </>
  );
};
