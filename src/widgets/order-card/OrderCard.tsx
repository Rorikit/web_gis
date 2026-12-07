import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Order } from '@/entities';
import { AuditHistoryTable } from '@/features/audit-history/ui/AuditHistoryTable';
import { useCurrentUser } from '@/features/auth/hooks/useAuth';
import { useUploadDamagePhoto } from '@/features/damages/hooks/useDamages';
import { useSaveOrderPoint } from '@/features/gis/hooks/useGis';
import { GisMiniPreview } from '@/features/gis/ui/GisMiniPreview';
import { GisPointPicker } from '@/features/gis/ui/GisPointPicker';
import { useUpdateOrder } from '@/features/orders/hooks/useOrders';
import { hasPermission } from '@/features/permissions/model/permissions';
import { Button, FormField, Input, Select, Tabs, Textarea } from '@/shared/ui';

const schema = z.object({
  orderNumber: z.string(),
  address: z.string(),
  orderKind: z.enum(['Текущий', 'Гарантийный']),
  openedAt: z.string(),
  validUntil: z.string(),
  closedAt: z.string(),
  areaState: z.string(),
  contractorType: z.string(),
  contractNumber: z.string(),
  contractorRequestDate: z.string(),
  note: z.string(),
  greenZoneArea: z.number(),
  curbCount: z.number(),
  improvementMain: z.number(),
  improvementInnerRoad: z.number(),
  improvementSidewalk: z.number(),
  improvementBlindArea: z.number(),
  improvementWalkway: z.number(),
});

type OrderForm = z.infer<typeof schema>;

const emptyToNull = (value: string) => (value ? value : null);

export const OrderCard = ({ order }: { order: Order }) => {
  const [tab, setTab] = useState('order');
  const [pickerOpen, setPickerOpen] = useState(false);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const { data: user } = useCurrentUser();
  const update = useUpdateOrder(order.id);
  const savePoint = useSaveOrderPoint(order.id);
  const uploadPhoto = useUploadDamagePhoto(order.id);
  const canEditOrder = hasPermission(user?.role, 'order.update');
  const canEditOopppr = hasPermission(user?.role, 'ooppprFields.update');
  // Фото доступны обеим ролям района и ООППР (просмотр — всем, у кого есть доступ к ордеру).
  const canEditPhotos = hasPermission(user?.role, 'damage.update') || hasPermission(user?.role, 'damage.orderFields.update');
  const { register, handleSubmit } = useForm<OrderForm>({
    defaultValues: {
      orderNumber: order.orderNumber,
      address: order.address,
      orderKind: order.orderKind ?? 'Текущий',
      openedAt: order.openedAt ?? '',
      validUntil: order.validUntil ?? '',
      closedAt: order.closedAt ?? '',
      areaState: order.areaState,
      contractorType: order.contractorType,
      contractNumber: order.contractNumber,
      contractorRequestDate: order.contractorRequestDate ?? '',
      note: order.note,
      greenZoneArea: order.greenZoneArea,
      curbCount: order.curbCount,
      improvementMain: order.improvementMain,
      improvementInnerRoad: order.improvementInnerRoad,
      improvementSidewalk: order.improvementSidewalk,
      improvementBlindArea: order.improvementBlindArea,
      improvementWalkway: order.improvementWalkway,
    },
  });

  const onSubmit = (values: OrderForm) => {
    const result = schema.safeParse(values);
    if (!result.success) return;
    const parsed = result.data;
    update.mutate({
      ...parsed,
      openedAt: emptyToNull(parsed.openedAt),
      validUntil: emptyToNull(parsed.validUntil),
      closedAt: emptyToNull(parsed.closedAt),
      contractorRequestDate: emptyToNull(parsed.contractorRequestDate),
    });
  };

  const tabs = [
    {
      id: 'order',
      label: 'Данные ордера',
      content: (
        <div className="form-grid">
          <FormField label="№ ордера"><Input disabled={!canEditOrder} {...register('orderNumber')} /></FormField>
          <FormField label="Адрес"><Input disabled={!canEditOrder} {...register('address')} /></FormField>
          <FormField label="Тип ордера">
            <Select disabled={!canEditOrder} {...register('orderKind')}>
              <option>Текущий</option>
              <option>Гарантийный</option>
            </Select>
          </FormField>
          <FormField label="Дата открытия ордера"><Input type="date" disabled={!canEditOrder} {...register('openedAt')} /></FormField>
          <FormField label="Ордер открыт до"><Input type="date" disabled={!canEditOrder} {...register('validUntil')} /></FormField>
          <FormField label="Дата закрытия ордера"><Input type="date" disabled={!canEditOrder} {...register('closedAt')} /></FormField>
          <FormField label="Дата подачи заявки на восстановление благоустройства">
            <Input type="date" disabled={!canEditOrder} {...register('contractorRequestDate')} />
          </FormField>
        </div>
      ),
    },
    {
      id: 'improvement',
      label: 'Благоустройство',
      content: (
        <div className="form-grid">
          <FormField label="Зеленая зона, м²">
            <Input type="number" disabled={!canEditOrder} {...register('greenZoneArea', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Бортовой камень, шт">
            <Input type="number" disabled={!canEditOrder} {...register('curbCount', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Проезжая часть (асфальт), м²">
            <Input type="number" disabled={!canEditOrder} {...register('improvementMain', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Внутриквартальная дорога (асфальт), м²">
            <Input type="number" disabled={!canEditOrder} {...register('improvementInnerRoad', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Тротуар (асфальт), м²">
            <Input type="number" disabled={!canEditOrder} {...register('improvementSidewalk', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Отмостка (асфальт), м²">
            <Input type="number" disabled={!canEditOrder} {...register('improvementBlindArea', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Пешеходная дорожка (асфальт), м²">
            <Input type="number" disabled={!canEditOrder} {...register('improvementWalkway', { valueAsNumber: true })} />
          </FormField>
          <FormField label="Состояние участка">
            <Input maxLength={255} disabled={!canEditOrder} {...register('areaState')} />
          </FormField>
        </div>
      ),
    },
    {
      id: 'oopppr',
      label: 'ООППР',
      content: (
        <div className="form-grid">
          <FormField label="Исполнитель благоустройства">
            <Input maxLength={512} disabled={!canEditOopppr} {...register('contractorType')} />
          </FormField>
          <FormField label="№ договора"><Input disabled={!canEditOopppr} {...register('contractNumber')} /></FormField>
          <FormField label="Примечание"><Textarea disabled={!canEditOopppr} {...register('note')} /></FormField>
        </div>
      ),
    },
    {
      id: 'photo',
      label: 'Фото',
      content: (
        <>
          <Button
            type="button"
            variant="secondary"
            disabled={!canEditPhotos || uploadPhoto.isPending}
            onClick={() => photoInputRef.current?.click()}
          >
            {uploadPhoto.isPending ? 'Загрузка…' : 'Загрузить фото'}
          </Button>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            style={{ display: 'none' }}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) uploadPhoto.mutate(file);
              event.target.value = '';
            }}
          />
          <div className="photo-grid" style={{ marginTop: 12 }}>
            {order.photos.map((photo) => (
              <a key={photo.id} className="photo-tile" href={photo.url} target="_blank" rel="noreferrer">
                <img src={photo.url} alt={photo.fileName} />
                <span>{photo.fileName}</span>
              </a>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'gis',
      label: 'GIS',
      content: (
        <>
          <div className="damage-gis-section__actions" style={{ marginBottom: 12 }}>
            <Button type="button" variant="secondary" disabled={!canEditOrder} onClick={() => setPickerOpen(true)}>
              {order.gisPoint ? 'Изменить точку' : 'Указать точку'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => order.gisPoint?.mapUrl && window.open(order.gisPoint.mapUrl)}>Открыть карту</Button>
          </div>
          <GisMiniPreview point={order.gisPoint} />
        </>
      ),
    },
    { id: 'history', label: 'История', content: <AuditHistoryTable entityType="order" entityId={order.id} /> },
  ];

  return (
    <form className="card" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="section-title">Карточка ордера</h2>
      <Tabs items={tabs} activeId={tab} onChange={setTab} />
      <div style={{ marginTop: 16 }}>
        <Button type="submit" disabled={update.isPending || (!canEditOrder && !canEditOopppr)}>Сохранить</Button>
      </div>
      <GisPointPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSave={({ latitude, longitude }) => {
          savePoint.mutate({ latitude, longitude }, { onSuccess: () => setPickerOpen(false) });
        }}
      />
    </form>
  );
};
