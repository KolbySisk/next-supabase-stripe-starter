import type { SceneVariant } from '@/components/ui/image-placeholder';
import type { Locale } from '@/i18n/config';

type Home = {
  hero: { eyebrow: string; sub: string };
  message: { eyebrow: string; title: string; body: string[] };
  concept: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  flow: { eyebrow: string; title: string; lead: string; steps: { place: string; title: string; body: string }[] };
  services: { eyebrow: string; title: string; items: { title: string; body: string; href: string; scene: SceneVariant }[] };
  facilities: { eyebrow: string; title: string; items: { title: string; body: string; href: string; scene: SceneVariant }[] };
  membership: { eyebrow: string; title: string; body: string; cta: string };
  safety: { eyebrow: string; title: string; items: string[]; cta: string };
  day: { eyebrow: string; title: string; note: string; items: { time: string; label: string }[] };
  join: { eyebrow: string; title: string; steps: string[]; cta: string };
  faq: { eyebrow: string; title: string; cta: string };
  closing: { title: string; body: string };
};

export const home: Record<Locale, Home> = {
  ja: {
    hero: { eyebrow: 'Members-only Dog Wellbeing Club — Tokyo & Nagano', sub: '東京の日常と、長野の自然をつなぐ完全会員制クラブ。2 つの拠点で、愛犬の心とからだの健やかさを支えます。' },
    message: {
      eyebrow: 'Brand Message',
      title: '都市で暮らすあなたに。\n自然で満たされる愛犬の日常を。',
      body: ['愛犬は、家族の一員です。だからこそ、走る喜び、穏やかな休息、信頼できる人との時間を、日々の暮らしの中に。', '私たちは、犬の意思と個体差を尊重し、自然環境と専門的なケアで、一頭ずつのウェルビーイングに向き合います。'],
    },
    concept: {
      eyebrow: 'Concept',
      title: 'クラブの 3 つの約束',
      items: [
        { title: '自然という環境', body: '長野の豊かな自然を、運動・散策・休息のすべての舞台に。' },
        { title: '一頭ずつの個別ケア', body: '食事・運動・トレーニング・休息を、その子に合わせて計画します。' },
        { title: '安全を最優先に', body: '体調や休息、相性を確認し、利用権限より安全を優先します。' },
      ],
    },
    flow: {
      eyebrow: 'Tokyo → Nagano',
      title: '東京から長野まで、すべてをクラブが。',
      lead: '東京のペットカフェでお預かりし、専用送迎で長野の複合施設へ。お迎えまで、移動の時間も含めてていねいにお世話します。',
      steps: [
        { place: 'TOKYO', title: 'ペットカフェで受付', body: '出発前の健康確認。ラウンジでのご相談も承ります。' },
        { place: 'ON THE ROAD', title: '専用送迎', body: '温度管理と休憩計画のもと、相性に配慮して移動します。' },
        { place: 'NAGANO', title: '自然の中での滞在', body: '宿泊・トレーニング・グラウンド・散策で過ごします。' },
        { place: 'TOKYO', title: '安全なお引き渡し', body: '有効期限付きの本人確認コードでお引き渡しします。' },
      ],
    },
    services: {
      eyebrow: 'Wellbeing Services',
      title: 'ウェルビーイングを支えるサービス',
      items: [
        { title: 'ドッグホテル', body: '個別の宿泊室で、ご家庭に近いリズムの滞在を。', href: '/services/hotel', scene: 'room' },
        { title: 'トレーニング', body: 'ポジティブ強化による個別・グループトレーニング。', href: '/services/training', scene: 'meadow' },
        { title: 'リハビリ・運動支援', body: '獣医師と連携した、からだにやさしい運動。', href: '/services/rehabilitation', scene: 'water' },
        { title: 'グラウンド・自然散策', body: '自然の地形を生かしたグラウンドと散策路。', href: '/services/grounds', scene: 'path' },
        { title: 'エンリッチメント', body: '嗅覚や知育を使い、心を満たす時間。', href: '/services/enrichment', scene: 'forest' },
        { title: '専用送迎', body: '東京と長野を結ぶ、会員専用の送迎。', href: '/services/transport', scene: 'mountain' },
      ],
    },
    facilities: {
      eyebrow: 'Facilities',
      title: '2 つの拠点（計画中）',
      items: [
        { title: '長野複合施設', body: '宿泊・トレーニング・屋外グラウンド・屋内運動施設・自然散策路を備えた複合施設を計画しています。', href: '/facilities/nagano', scene: 'forest' },
        { title: '東京ペットカフェ', body: '会員ラウンジであり、長野への送迎の受付・引き渡し拠点となるカフェを計画しています。', href: '/facilities/tokyo-cafe', scene: 'lounge' },
      ],
    },
    membership: {
      eyebrow: 'Membership',
      title: '3 つのメンバーシップ',
      body: 'ESSENTIAL・SIGNATURE・PRESTIGE（いずれも仮称）の 3 プランを検討しています。施設・サービスごとの利用権限と、優先予約・コンシェルジュ等の特典を比較いただけます。',
      cta: 'プランを比較する',
    },
    safety: {
      eyebrow: 'Safety & Expertise',
      title: '安全性と専門性',
      items: ['体罰・恐怖・威圧を用いないトレーニング', '予約前の健康状態・書類有効期限・相性の自動確認（実装予定）', '服薬等の重要業務の二重確認', '事故・ヒヤリハットの記録と再発防止', '診療行為と運動支援の明確な区別', '会員情報・愛犬情報の厳格なアクセス管理'],
      cta: '安全管理について',
    },
    day: {
      eyebrow: 'A Day at the Estate',
      title: '愛犬の一日の過ごし方（例）',
      note: '体調と気分に合わせて、休息を優先し柔軟に変更します。',
      items: [
        { time: '08:00', label: '朝食' },
        { time: '09:00', label: '自然散策' },
        { time: '10:30', label: 'トレーニング' },
        { time: '12:00', label: '昼食・休息' },
        { time: '14:00', label: 'グラウンド' },
        { time: '16:00', label: 'エンリッチメント' },
        { time: '18:00', label: '夕食' },
        { time: '20:00', label: '就寝準備' },
      ],
    },
    join: {
      eyebrow: 'How to Join',
      title: '入会までの流れ',
      steps: ['入会申請', 'カウンセリング', '健康・行動の確認', '体験利用（必要に応じて）', '審査', 'ご契約・初回決済', 'アカウント有効化'],
      cta: '入会案内を見る',
    },
    faq: { eyebrow: 'FAQ', title: 'よくあるご質問', cta: 'すべてのご質問を見る' },
    closing: { title: 'まずは、施設見学から。', body: '開業準備中のため、見学・相談のご希望を先行して承っています。日程は担当者よりご連絡します。' },
  },
  en: {
    hero: { eyebrow: 'Members-only Dog Wellbeing Club — Tokyo & Nagano', sub: 'A members-only club connecting everyday life in Tokyo with the nature of Nagano — caring for your dog’s body and mind across two places.' },
    message: {
      eyebrow: 'Brand Message',
      title: 'For you, living in the city.\nFor your dog, days enriched by nature.',
      body: ['Your dog is family. So the joy of running, peaceful rest and time with people they trust belong in everyday life.', 'We respect each dog’s choices and individuality, and care for their wellbeing through nature and expert attention.'],
    },
    concept: {
      eyebrow: 'Concept',
      title: 'Three promises',
      items: [
        { title: 'Nature as the setting', body: 'Nagano’s landscape as the stage for exercise, exploration and rest.' },
        { title: 'Individual care', body: 'Meals, exercise, training and rest planned around each dog.' },
        { title: 'Safety first', body: 'Condition, rest and compatibility always come before entitlements.' },
      ],
    },
    flow: {
      eyebrow: 'Tokyo → Nagano',
      title: 'From Tokyo to Nagano, the club takes care of everything.',
      lead: 'We welcome your dog at our Tokyo café and travel by private transfer to the Nagano estate, caring for them every step of the way until collection.',
      steps: [
        { place: 'TOKYO', title: 'Check-in at the café', body: 'A pre-departure health check, and consultations in the lounge.' },
        { place: 'ON THE ROAD', title: 'Private transfer', body: 'Temperature-managed travel with planned rest stops and thoughtful pairing.' },
        { place: 'NAGANO', title: 'Time in nature', body: 'Stays, training, open grounds and nature walks.' },
        { place: 'TOKYO', title: 'Secure collection', body: 'Hand-over with a time-limited verification code.' },
      ],
    },
    services: {
      eyebrow: 'Wellbeing Services',
      title: 'Services for wellbeing',
      items: [
        { title: 'Dog Hotel', body: 'Private suites and a rhythm close to home.', href: '/services/hotel', scene: 'room' },
        { title: 'Training', body: 'Private and group training through positive reinforcement.', href: '/services/training', scene: 'meadow' },
        { title: 'Rehabilitation & Movement', body: 'Gentle exercise in partnership with veterinarians.', href: '/services/rehabilitation', scene: 'water' },
        { title: 'Grounds & Nature', body: 'Open grounds and trails shaped by the landscape.', href: '/services/grounds', scene: 'path' },
        { title: 'Enrichment', body: 'Scent work and puzzles that fulfil the mind.', href: '/services/enrichment', scene: 'forest' },
        { title: 'Private Transfer', body: 'Members-only transfers between Tokyo and Nagano.', href: '/services/transport', scene: 'mountain' },
      ],
    },
    facilities: {
      eyebrow: 'Facilities',
      title: 'Two places (in planning)',
      items: [
        { title: 'Nagano Estate', body: 'An estate planned with private accommodation, training, outdoor grounds, an indoor hall and nature trails.', href: '/facilities/nagano', scene: 'forest' },
        { title: 'Tokyo Lounge & Café', body: 'A members’ lounge planned as the check-in and hand-over point for transfers to Nagano.', href: '/facilities/tokyo-cafe', scene: 'lounge' },
      ],
    },
    membership: {
      eyebrow: 'Membership',
      title: 'Three memberships',
      body: 'We are considering three plans — ESSENTIAL, SIGNATURE and PRESTIGE (working names). Compare entitlements by facility and service, along with priority booking and concierge benefits.',
      cta: 'Compare plans',
    },
    safety: {
      eyebrow: 'Safety & Expertise',
      title: 'Safety and expertise',
      items: ['Training without punishment, fear or intimidation', 'Automatic pre-booking checks of health, document validity and compatibility (planned)', 'Double-checks for critical tasks such as medication', 'Recording incidents and near-misses to prevent recurrence', 'A clear line between veterinary care and movement support', 'Strict access control for member and dog information'],
      cta: 'About safety',
    },
    day: {
      eyebrow: 'A Day at the Estate',
      title: 'A day in the life (example)',
      note: 'Plans adapt to condition and mood, with rest always prioritised.',
      items: [
        { time: '08:00', label: 'Breakfast' },
        { time: '09:00', label: 'Nature walk' },
        { time: '10:30', label: 'Training' },
        { time: '12:00', label: 'Lunch & rest' },
        { time: '14:00', label: 'Grounds' },
        { time: '16:00', label: 'Enrichment' },
        { time: '18:00', label: 'Dinner' },
        { time: '20:00', label: 'Settling for the night' },
      ],
    },
    join: {
      eyebrow: 'How to Join',
      title: 'The path to membership',
      steps: ['Application', 'Consultation', 'Health & behaviour review', 'Trial visit (if needed)', 'Review', 'Contract & first payment', 'Account activation'],
      cta: 'How to join',
    },
    faq: { eyebrow: 'FAQ', title: 'Frequently asked questions', cta: 'See all questions' },
    closing: { title: 'Begin with a private visit.', body: 'While we prepare for opening, we are accepting early requests for visits and consultations. Our team will contact you about dates.' },
  },
};
