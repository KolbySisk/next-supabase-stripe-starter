import type { LocalizedPage } from './types';

const planNoteJa = 'サービス内容・提供時間・料金は計画段階であり、確定ではありません。';
const planNoteEn = 'Service details, hours and fees are at the planning stage and not yet final.';

export const servicePages: Record<string, LocalizedPage> = {
  '/services/hotel': {
    ja: {
      eyebrow: 'Dog Hotel',
      title: '静けさと安心に包まれる、個別の滞在。',
      lead: '一頭ずつの生活リズムを尊重し、ご家庭に近い食事・休息・運動の計画で滞在をお手伝いします。',
      description: '長野複合施設に計画中のドッグホテル（個別宿泊）の概要。',
      hero: 'room',
      blocks: [
        { type: 'note', tone: 'provisional', text: planNoteJa },
        {
          type: 'schedule',
          heading: '滞在の一日（例）',
          items: [
            { time: '08:00', label: '朝食・健康観察' },
            { time: '09:00', label: '自然散策' },
            { time: '10:30', label: 'トレーニング（希望者・体調に応じて）' },
            { time: '12:00', label: '昼食・休息' },
            { time: '14:00', label: 'グラウンド' },
            { time: '16:00', label: 'エンリッチメント' },
            { time: '18:00', label: '夕食' },
            { time: '20:00', label: '就寝準備' },
          ],
        },
        {
          type: 'list',
          heading: '滞在中のケア',
          items: ['ご家庭の食事内容・給餌時間・服薬指示に沿ったケア（服薬は二重確認を実施）', '十分な休息時間の確保', '体調や気分に応じたスケジュールの柔軟な変更', '会員ポータルでの写真・活動記録の共有（Phase 05 で実装予定）'],
        },
      ],
    },
    en: {
      eyebrow: 'Dog Hotel',
      title: 'Private stays wrapped in calm and reassurance.',
      lead: 'We respect each dog’s rhythm, with meals, rest and exercise planned to feel close to home.',
      description: 'Overview of the dog hotel (private suites) planned at the Nagano estate.',
      hero: 'room',
      blocks: [
        { type: 'note', tone: 'provisional', text: planNoteEn },
        {
          type: 'schedule',
          heading: 'A day during a stay (example)',
          items: [
            { time: '08:00', label: 'Breakfast & health check' },
            { time: '09:00', label: 'Nature walk' },
            { time: '10:30', label: 'Training (if wished and suitable)' },
            { time: '12:00', label: 'Lunch & rest' },
            { time: '14:00', label: 'Outdoor ground' },
            { time: '16:00', label: 'Enrichment' },
            { time: '18:00', label: 'Dinner' },
            { time: '20:00', label: 'Settling for the night' },
          ],
        },
        {
          type: 'list',
          heading: 'Care during stays',
          items: ['Your usual diet, feeding times and medication instructions (medication is double-checked)', 'Ample rest time', 'Flexible schedules adapted to condition and mood', 'Photos and activity records in the members’ portal (planned for Phase 05)'],
        },
      ],
    },
  },

  '/services/training': {
    ja: {
      eyebrow: 'Training',
      title: '叱らない。怖がらせない。できたを重ねる。',
      lead: 'ポジティブ強化に基づく個別・グループトレーニングで、愛犬とご家族の暮らしやすさを育てます。',
      description: 'ポジティブトレーニングを基本とした個別・グループトレーニング。',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          heading: 'プログラム（計画）',
          items: [
            { title: '個別トレーニング', body: '目標や課題に合わせて、担当トレーナーが個別に計画します。' },
            { title: 'グループトレーニング', body: '相性と体格に配慮した少人数で、社会性を穏やかに育みます。' },
            { title: 'ご家族向けセッション', body: 'ご家庭で続けられる方法を、飼い主さまと一緒に練習します。' },
          ],
        },
        {
          type: 'list',
          heading: 'トレーニングの原則',
          items: ['体罰・恐怖・威圧・苦痛を利用しない', '犬の自発的な参加を尊重し、嫌がる場合は中止する', '休息を十分にとり、短い時間から始める', '進捗はトレーニング記録として共有する'],
        },
        { type: 'note', tone: 'provisional', text: planNoteJa },
      ],
    },
    en: {
      eyebrow: 'Training',
      title: 'No scolding. No fear. Small successes, built together.',
      lead: 'Private and group training based on positive reinforcement, helping dogs and families live comfortably together.',
      description: 'Private and group training grounded in positive methods.',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          heading: 'Programmes (planned)',
          items: [
            { title: 'Private training', body: 'A dedicated trainer plans sessions around your goals.' },
            { title: 'Group training', body: 'Small groups matched for temperament and size to gently build social confidence.' },
            { title: 'Family sessions', body: 'Practise methods you can continue at home, together with your trainer.' },
          ],
        },
        {
          type: 'list',
          heading: 'Our training principles',
          items: ['No punishment, fear, intimidation or pain', 'Respect voluntary participation — we stop if a dog is unwilling', 'Plenty of rest, starting with short sessions', 'Progress shared as training records'],
        },
        { type: 'note', tone: 'provisional', text: planNoteEn },
      ],
    },
  },

  '/services/rehabilitation': {
    ja: {
      eyebrow: 'Rehabilitation & Movement',
      title: '獣医師と連携した、からだにやさしい運動支援。',
      lead: '加齢や体調に配慮した、無理のない運動の機会をつくります。',
      description: '獣医師との連携を前提とした運動支援の考え方。',
      hero: 'water',
      blocks: [
        {
          type: 'text',
          heading: '診療と運動支援を区別します',
          paragraphs: [
            '診断・治療などの診療行為は獣医師が行います。スタッフは獣医師の指示や連携のもとで、日常的な運動支援を担当します。',
            '診療に該当するかどうかの判断と体制は、獣医師法等の関係法令を確認のうえ、提携獣医師と取り決めます。',
          ],
        },
        { type: 'list', heading: '想定している支援', items: ['ゆるやかな歩行運動', 'バランス・筋力維持のための運動', '体重管理のための運動計画'] },
        { type: 'note', tone: 'warning', text: '当クラブの運動支援は医療行為の代わりにはなりません。治療が必要な場合は、かかりつけ動物病院にご相談ください。' },
      ],
    },
    en: {
      eyebrow: 'Rehabilitation & Movement',
      title: 'Gentle movement support, in partnership with veterinarians.',
      lead: 'Opportunities for comfortable exercise that respect age and condition.',
      description: 'Our approach to movement support in partnership with veterinarians.',
      hero: 'water',
      blocks: [
        {
          type: 'text',
          heading: 'We distinguish veterinary care from movement support',
          paragraphs: [
            'Diagnosis and treatment are performed by veterinarians. Our staff provide everyday movement support under veterinary direction and coordination.',
            'What counts as veterinary practice, and the arrangements for it, will be agreed with partner veterinarians after reviewing the Veterinarians Act and related laws.',
          ],
        },
        { type: 'list', heading: 'Support we envisage', items: ['Gentle walking exercise', 'Exercises for balance and strength', 'Exercise plans supporting weight management'] },
        { type: 'note', tone: 'warning', text: 'Our movement support is not a substitute for veterinary treatment. Please consult your regular veterinary clinic when treatment is needed.' },
      ],
    },
  },

  '/services/grounds': {
    ja: {
      eyebrow: 'Grounds & Nature',
      title: '思いきり走り、ゆっくり嗅ぎ、季節を感じる。',
      lead: '自然の地形を生かしたグラウンドと散策路を計画しています。',
      description: '大型屋外グラウンド・屋内運動施設・自然散策の計画。',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          items: [
            { title: '大型屋外グラウンド', body: '体格・相性ごとにエリアを分けて利用する計画です。' },
            { title: '屋内運動施設', body: '猛暑・大雪・雨天時にも運動できる空間を計画しています。' },
            { title: '自然散策', body: 'スタッフが同行し、においを嗅ぐ時間を大切にした散策を行います。' },
          ],
        },
        { type: 'list', heading: '安全のために', items: ['天候・気温・路面状況による利用制限', '同時利用頭数の上限管理', '逸走防止柵と出入口の二重扉（計画）'] },
        { type: 'image', variant: 'meadow', caption: 'イメージ：グラウンド（実際の施設写真ではありません）' },
      ],
    },
    en: {
      eyebrow: 'Grounds & Nature',
      title: 'Run freely, sniff slowly, feel the seasons.',
      lead: 'We are planning grounds and trails that make use of the natural landscape.',
      description: 'Plans for the outdoor ground, indoor hall and nature walks.',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          items: [
            { title: 'Large outdoor ground', body: 'Areas divided by size and compatibility.' },
            { title: 'Indoor exercise hall', body: 'Space to exercise during extreme heat, snow or rain.' },
            { title: 'Nature walks', body: 'Accompanied walks that leave plenty of time for sniffing.' },
          ],
        },
        { type: 'list', heading: 'For safety', items: ['Restrictions according to weather, temperature and ground conditions', 'Limits on the number of dogs at a time', 'Escape-proof fencing and double-gated entrances (planned)'] },
        { type: 'image', variant: 'meadow', caption: 'Illustrative image: outdoor ground (not an actual photograph)' },
      ],
    },
  },

  '/services/enrichment': {
    ja: {
      eyebrow: 'Enrichment',
      title: '考える、探す、くつろぐ。心を満たす時間。',
      lead: '嗅覚を使う遊びや知育、穏やかなリラクゼーションで、犬らしい行動の機会をつくります。',
      description: 'エンリッチメント活動とリラクゼーション。',
      hero: 'forest',
      blocks: [
        { type: 'cards', items: [
          { title: 'ノーズワーク', body: '嗅覚を使って探す遊びで、心地よい集中と満足感を。' },
          { title: '知育・パズル', body: '年齢や得意に合わせて難易度を調整します。' },
          { title: 'リラクゼーション', body: '静かな空間で、ゆっくり休む時間をつくります。' },
        ] },
        { type: 'text', paragraphs: ['活動内容は、愛犬の好きな遊び・苦手なもの・その日の様子に合わせて選びます。'] },
      ],
    },
    en: {
      eyebrow: 'Enrichment',
      title: 'Think, seek, unwind — time that fulfils.',
      lead: 'Scent games, puzzles and calm relaxation give dogs the chance to simply be dogs.',
      description: 'Enrichment activities and relaxation.',
      hero: 'forest',
      blocks: [
        { type: 'cards', items: [
          { title: 'Nosework', body: 'Searching games that bring focus and satisfaction.' },
          { title: 'Puzzles', body: 'Difficulty adjusted to age and strengths.' },
          { title: 'Relaxation', body: 'Quiet spaces for unhurried rest.' },
        ] },
        { type: 'text', paragraphs: ['Activities are chosen around your dog’s favourite games, sensitivities and how they are feeling that day.'] },
      ],
    },
  },

  '/services/transport': {
    ja: {
      eyebrow: 'Private Transfer',
      title: '東京から長野へ。移動の時間も、ていねいに。',
      lead: '東京ペットカフェと長野複合施設を結ぶ専用送迎を計画しています。',
      description: '東京・長野間の専用送迎サービスの計画と安全管理。',
      hero: 'mountain',
      blocks: [
        {
          type: 'steps',
          heading: '送迎の流れ（計画）',
          items: [
            { title: '東京拠点で受付', body: '出発前に健康状態を確認します。' },
            { title: '乗車・出発', body: '体格と相性に配慮してクレートを割り当てます。' },
            { title: '移動・休憩', body: '車内温度を管理し、計画的に休憩をとります。' },
            { title: '長野到着・引き渡し', body: '施設スタッフへ健康状態とともに引き継ぎます。' },
            { title: '帰路・お引き渡し', body: '有効期限付きの本人確認コードで、確実にお引き渡しします。' },
          ],
        },
        {
          type: 'list',
          heading: 'プライバシーと安全',
          items: ['送迎状況は会員ポータルでお知らせします（他の会員さまや同乗犬の情報は表示しません）', 'お引き渡し用コードには氏名・住所・電話番号を含めません', '通信障害時も紙の手順書で安全に業務を継続します'],
        },
        { type: 'note', tone: 'provisional', text: '有償送迎の事業形態に応じた運送事業上の許認可について、所管官庁へ確認中です。確認完了までサービス内容は確定しません。' },
      ],
    },
    en: {
      eyebrow: 'Private Transfer',
      title: 'From Tokyo to Nagano — with care on every mile.',
      lead: 'We are planning private transfers between the Tokyo lounge and the Nagano estate.',
      description: 'Plans and safety management for private transfers between Tokyo and Nagano.',
      hero: 'mountain',
      blocks: [
        {
          type: 'steps',
          heading: 'How transfers work (planned)',
          items: [
            { title: 'Check-in in Tokyo', body: 'A health check before departure.' },
            { title: 'Boarding & departure', body: 'Crates assigned according to size and compatibility.' },
            { title: 'On the road', body: 'Managed cabin temperature and planned rest stops.' },
            { title: 'Arrival & hand-over', body: 'Handed to estate staff together with a health update.' },
            { title: 'Return & collection', body: 'Secure collection using a time-limited verification code.' },
          ],
        },
        {
          type: 'list',
          heading: 'Privacy and safety',
          items: ['Transfer status in the members’ portal (no information about other members or dogs on board)', 'Hand-over codes never contain names, addresses or phone numbers', 'Paper procedures let staff continue safely during network outages'],
        },
        { type: 'note', tone: 'provisional', text: 'We are confirming with the relevant authorities which transport licences apply to a paid transfer service. Service details are not final until this is complete.' },
      ],
    },
  },

  '/safety': {
    ja: {
      eyebrow: 'Safety & Hygiene',
      title: '安全と衛生を、すべてに優先します。',
      lead: '施設の利益や会員の利用権限よりも、犬の安全とウェルビーイングを優先することを運営の原則とします。',
      description: '安全管理・衛生管理・緊急時対応の方針。',
      hero: 'water',
      blocks: [
        {
          type: 'cards',
          heading: '安全管理',
          items: [
            { title: '予約前の確認', body: '健康状態、ワクチン等の有効期限、他犬との相性、休息時間を確認します。' },
            { title: '収容能力の管理', body: '施設・スタッフ・車両の上限を超える予約はお受けしません。' },
            { title: '記録と報告', body: '事故・ヒヤリハットを記録し、再発防止に生かします。' },
          ],
        },
        {
          type: 'cards',
          heading: '衛生管理',
          items: [
            { title: '清掃・消毒', body: '清掃・消毒の実施記録を残します。' },
            { title: '感染症対策', body: '隔離対応の手順と専用スペースを計画しています。' },
            { title: '温度・湿度', body: '飼養環境の温度・湿度を管理します。' },
          ],
        },
        {
          type: 'list',
          heading: '緊急時への備え',
          items: ['地震・火災・豪雨・大雪・停電・通信障害等への対応手順', '提携動物病院との連携体制', '飼い主さまへの一斉連絡手段', 'システム停止時のオフライン業務手順'],
        },
        { type: 'note', tone: 'info', text: '各基準は、動物愛護管理法および環境省の定める基準等を確認のうえ最終化します。' },
      ],
    },
    en: {
      eyebrow: 'Safety & Hygiene',
      title: 'Safety and hygiene come before everything.',
      lead: 'Our operating principle: a dog’s safety and wellbeing take priority over commercial interests and membership entitlements.',
      description: 'Our policies on safety, hygiene and emergency response.',
      hero: 'water',
      blocks: [
        {
          type: 'cards',
          heading: 'Safety',
          items: [
            { title: 'Pre-booking checks', body: 'Health, document validity, compatibility with other dogs and rest time.' },
            { title: 'Capacity control', body: 'We never accept bookings beyond facility, staff or vehicle limits.' },
            { title: 'Records & reporting', body: 'Incidents and near-misses are recorded and used to prevent recurrence.' },
          ],
        },
        {
          type: 'cards',
          heading: 'Hygiene',
          items: [
            { title: 'Cleaning & disinfection', body: 'Every clean and disinfection is logged.' },
            { title: 'Infection control', body: 'Isolation procedures and dedicated space are planned.' },
            { title: 'Temperature & humidity', body: 'Living environments are monitored.' },
          ],
        },
        {
          type: 'list',
          heading: 'Emergency preparedness',
          items: ['Procedures for earthquakes, fire, heavy rain, snow, power cuts and network outages', 'Coordination with partner veterinary clinics', 'Means of contacting all owners at once', 'Offline procedures in case systems are unavailable'],
        },
        { type: 'note', tone: 'info', text: 'All standards will be finalised after reviewing the Act on Welfare and Management of Animals and Ministry of the Environment standards.' },
      ],
    },
  },
};
