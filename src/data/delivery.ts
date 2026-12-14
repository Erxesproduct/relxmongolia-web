export type DeliveryZoneId = 'ub-6-districts' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  description: string;
}

export const UB_DELIVERY_FEE_MNT = 6000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-6-districts',
    name: 'Улаанбаатар — 6 дүүрэг (СХД, ХУД, БГД, БЗД, СБД, ЧД)',
    eta: '24–48 цагийн дотор (Ажлын өдрүүдэд)',
    feeMnt: UB_DELIVERY_FEE_MNT,
    description:
      'Захиалга баталгаажсанаас хойш 24–48 цагт ажлын өдрүүдэд хүргэгдэнэ. Хөдөө орон нутагт болон амралтын өдрүүдэд хүргэлт гарах боломжгүй.',
  },
  {
    id: 'pickup',
    name: 'Өөрөө очиж авах (СХД, 38-р хороо)',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    description: 'Захиалга баталгаажсаны дараа 9990-8125 утсаар холбогдон авна.',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга RelxMongolia системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Агуулахаас шалгаж хүргэлтэнд бэлтгэж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан таны хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(zoneId: DeliveryZoneId): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return UB_DELIVERY_FEE_MNT;
  return zone.feeMnt;
}
