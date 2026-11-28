import type { Locale } from '@/i18n/config';

import type { ServiceCode } from './types';

export const serviceLabels: Record<ServiceCode, Record<Locale, string>> = {
  CAFE: { ja: 'ペットカフェ（ラウンジ）', en: 'Café & lounge' },
  DAYCARE: { ja: '日帰り利用', en: 'Day visits' },
  HOTEL: { ja: 'ホテル宿泊', en: 'Hotel stays' },
  TRAINING_PRIVATE: { ja: '個別トレーニング', en: 'Private training' },
  TRAINING_GROUP: { ja: 'グループトレーニング', en: 'Group training' },
  REHAB: { ja: 'リハビリ・運動支援', en: 'Rehabilitation & movement' },
  GROUNDS: { ja: 'グラウンド', en: 'Grounds' },
  NATURE_WALK: { ja: '自然散策', en: 'Nature walks' },
  TRANSPORT: { ja: '専用送迎', en: 'Private transfer' },
  CONCIERGE: { ja: 'コンシェルジュ', en: 'Concierge' },
};

export function serviceOptions(locale: Locale) {
  return (Object.keys(serviceLabels) as ServiceCode[]).map((code) => ({ value: code, label: serviceLabels[code][locale] }));
}
