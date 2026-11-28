import type { Locale } from '@/i18n/config';

export type FaqItem = { q: string; a: string };
export type FaqCategory = { title: string; items: FaqItem[] };

export const faq: Record<Locale, FaqCategory[]> = {
  ja: [
    {
      title: '入会について',
      items: [
        { q: 'すぐに入会できますか？', a: '当クラブは承認制です。入会申請後、カウンセリング・健康状態の確認・必要に応じた体験利用を経て、審査のうえご案内します。' },
        { q: '入会審査で収入証明などは必要ですか？', a: '不要です。審査に必要のない所得証明・資産情報・本人確認書類の提出は求めません。' },
        { q: '多頭飼いでも入会できますか？', a: 'はい。登録可能な頭数と追加料金はプランによって異なります（現在検討中）。' },
      ],
    },
    {
      title: 'サービスについて',
      items: [
        { q: 'どのようなトレーニング方法ですか？', a: 'ポジティブ強化を基本とし、体罰・恐怖・威圧・苦痛を利用する方法は一切用いません。' },
        { q: '無制限プランなら、いつでも予約できますか？', a: '無制限プランでも、施設の収容能力・愛犬の体調・休息時間・安全基準を優先するため、ご希望に添えない場合があります。' },
        { q: '滞在中の様子は見られますか？', a: '会員ポータルで、スタッフが投稿する写真・活動記録・ウェルビーイングレポートをご覧いただけるよう準備しています。リアルタイムカメラは、他の会員さまやスタッフのプライバシー対策が整うまで提供しません。' },
        { q: '滞在中に体調を崩したらどうなりますか？', a: '活動を中止して休息を確保し、飼い主さまへご連絡します。必要に応じて提携動物病院と連携します。' },
      ],
    },
    {
      title: '料金・契約について',
      items: [
        { q: '料金はいくらですか？', a: '現在検討中です。正式決定後に会員プラン比較ページでご案内します。' },
        { q: '退会はできますか？', a: 'はい。会員契約規約に定める条件に従い、不要な障壁なく手続きいただけるようにします。' },
        { q: 'プラン内容が変更されたら、契約中の条件も変わりますか？', a: 'いいえ。プランを改定しても、契約中の会員さまには契約時のバージョンの条件が適用されます。' },
      ],
    },
    {
      title: 'プライバシーについて',
      items: [
        { q: '愛犬の写真が広告に使われることはありますか？', a: '広告・SNS への掲載は、任意の同意をいただいた場合に限ります。会員向けの共有とは別の同意として管理し、いつでも撤回できます。' },
        { q: 'カード情報は保存されますか？', a: 'クレジットカード番号・セキュリティコードを当クラブのサーバーやデータベースに保存することはありません。決済事業者が安全に取り扱います。' },
      ],
    },
  ],
  en: [
    {
      title: 'Membership',
      items: [
        { q: 'Can I join immediately?', a: 'Membership is by approval. After you apply, we hold a consultation, review your dog’s health and, where needed, arrange a trial visit before making a decision.' },
        { q: 'Do you require proof of income?', a: 'No. We never request income, asset or identity documents that are unnecessary for review.' },
        { q: 'Can I register more than one dog?', a: 'Yes. The number of dogs and any additional fee depend on the plan (under consideration).' },
      ],
    },
    {
      title: 'Services',
      items: [
        { q: 'What training methods do you use?', a: 'Positive reinforcement. We never use punishment, fear, intimidation or pain.' },
        { q: 'Does an unlimited plan mean I can always book?', a: 'Even on unlimited plans, capacity, your dog’s condition, rest and safety standards take priority, so we may not always be able to accommodate a request.' },
        { q: 'Can I see how my dog is doing during a stay?', a: 'We are preparing photos, activity records and wellbeing reports in the members’ portal. Live cameras will not be offered until privacy protections for other members and staff are in place.' },
        { q: 'What if my dog becomes unwell during a stay?', a: 'We stop activities, ensure rest and contact you, coordinating with partner veterinary clinics where needed.' },
      ],
    },
    {
      title: 'Fees & contracts',
      items: [
        { q: 'How much does membership cost?', a: 'Fees are under consideration and will be published on the Membership Plans page once finalised.' },
        { q: 'Can I cancel my membership?', a: 'Yes — in line with the Membership Agreement, without unnecessary obstacles.' },
        { q: 'If a plan changes, do my terms change?', a: 'No. Existing members keep the terms of the plan version they signed.' },
      ],
    },
    {
      title: 'Privacy',
      items: [
        { q: 'Will photos of my dog be used in advertising?', a: 'Only with your optional consent, managed separately from sharing with you, and withdrawable at any time.' },
        { q: 'Do you store my card details?', a: 'No. Card numbers and security codes are never stored on our servers or databases; they are handled by our payment provider.' },
      ],
    },
  ],
};
