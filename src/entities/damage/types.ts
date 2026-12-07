import type { GisPoint } from '@/entities/gis-point/types';
import type { Photo } from '@/entities/photo/types';

export type NetworkType = 'ОТ' | 'ГВС';
export type DamageType = 'Текущее' | 'Гидравлическое';
export type OrderKind = 'Текущий' | 'Гарантийный';
// Состояние участка — свободный текст (раньше был фиксированный список).
export type AreaState = string;

export type Damage = {
  id: string;
  districtId: string;
  address: string;
  networkType: NetworkType;
  detectedAt: string;
  fixedAt: string | null;
  orderNumber: string;
  orderOpenedAt: string | null;
  orderValidUntil: string | null;
  heatSource: string;
  damageType: DamageType;
  disconnectedAddresses: string;
  damageDescription: string;
  orderKind: OrderKind | null;
  greenZoneArea: number;
  improvementMain: number;
  improvementInnerRoad: number;
  improvementSidewalk: number;
  improvementBlindArea: number;
  improvementWalkway: number;
  curbCount: number;
  areaState: string;
  contractorType: string;
  contractNumber: string;
  contractorRequestDate: string | null;
  note: string;
  orderClosedAt: string | null;
  gisPoint: GisPoint | null;
  photos: Photo[];
  createdAt: string;
  updatedAt: string;
  archived: boolean;
};
