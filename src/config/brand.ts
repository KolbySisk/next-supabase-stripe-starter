/**
 * ブランド設定（一元管理）
 * 施設名称・ロゴ・キャッチコピーは正式決定後にこのファイルのみを変更する。
 * ※ 現在の値はすべて【仮称・仮設定】です（docs/DECISIONS.md D-004）。
 */
export const brand = {
  /** 仮称。正式名称決定後に変更 */
  name: 'DOG WELLBEING CLUB',
  shortName: 'DWC',
  isProvisionalName: true,
  tagline: {
    ja: '都市で暮らすあなたに。自然で満たされる愛犬の日常を。',
    en: 'A life enriched by nature.',
  },
  values: ['Wellbeing', 'Trust', 'Nature', 'Compassion', 'Exclusivity', 'Safety', 'Personalised Care'] as const,
  /** 運営会社名は未確定。確定するまで表示上は「未定」とする */
  operator: {
    ja: '運営会社（設立準備中・名称未定）',
    en: 'Operating company (in formation, name TBD)',
  },
  /** 連絡先は未確定。架空の電話番号・住所を表示しない */
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },
} as const;

export type Brand = typeof brand;
