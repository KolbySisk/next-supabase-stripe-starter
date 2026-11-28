import type { LocalizedPage } from './types';

export const brandPages: Record<string, LocalizedPage> = {
  '/about': {
    ja: {
      eyebrow: 'Our Philosophy',
      title: '愛犬の「健やかさ」を、暮らしの中心に。',
      lead: '私たちは、犬の身体的・精神的・社会的なウェルビーイングを何よりも大切にする、完全会員制のクラブを準備しています。',
      description: 'DOG WELLBEING CLUB（仮称）のブランドコンセプトと大切にしている価値観。',
      hero: 'mountain',
      blocks: [
        {
          type: 'text',
          heading: '都市と自然を、ひとつの日常に。',
          paragraphs: [
            '東京での暮らしは便利で刺激に満ちていますが、犬にとっては走る場所や静かに休める環境が限られることもあります。',
            '私たちは東京都内のペットカフェを日常の接点・送迎の拠点とし、長野県の自然豊かな環境に計画している複合施設へ、専用の送迎でお連れします。都市で暮らすご家族と、自然で満たされる愛犬の時間を結ぶこと。それがクラブの役割です。',
          ],
        },
        {
          type: 'cards',
          heading: '私たちが大切にする 7 つの価値',
          items: [
            { title: 'Wellbeing', body: '身体・心・社会性の健やかさを、一頭ずつの個性に合わせて考えます。' },
            { title: 'Trust', body: '記録と報告を丁寧に。見えないところこそ誠実であることを約束します。' },
            { title: 'Nature', body: '土の感触、風、季節の移ろい。自然環境そのものを体験の中心に置きます。' },
            { title: 'Compassion', body: '犬の意思と気持ちを尊重し、無理をさせないことを基本とします。' },
            { title: 'Exclusivity', body: '会員制により、一頭ごとに十分な時間と空間を確保します。' },
            { title: 'Safety', body: '健康状態・休息・相性を確認し、安全を利用権限より優先します。' },
            { title: 'Personalised Care', body: '食事・運動・トレーニング・休息を個別に計画します。' },
          ],
        },
        {
          type: 'text',
          heading: '私たちが行わないこと',
          paragraphs: [
            '体罰、恐怖、威圧、苦痛を利用するトレーニングや取り扱いは一切行いません。チョークチェーンやショックカラー等、痛みや恐怖を与える器具も使用しません。',
            'また、会員プランの利用回数が残っていても、犬の体調や休息の必要性、施設の安全基準を優先します。',
          ],
        },
        { type: 'note', tone: 'provisional', text: '施設名称「DOG WELLBEING CLUB」は仮称です。正式名称・ロゴは決定次第更新します。' },
      ],
    },
    en: {
      eyebrow: 'Our Philosophy',
      title: 'Putting your dog’s wellbeing at the heart of everyday life.',
      lead: 'We are preparing a members-only club devoted, above all, to the physical, emotional and social wellbeing of dogs.',
      description: 'The concept and values behind DOG WELLBEING CLUB (working name).',
      hero: 'mountain',
      blocks: [
        {
          type: 'text',
          heading: 'City life and nature, woven into one routine.',
          paragraphs: [
            'Life in Tokyo is convenient and stimulating, yet for dogs, places to run freely or rest in quiet can be scarce.',
            'Our Tokyo lounge & café will be your everyday point of contact and transfer hub. From there, we take dogs by private transfer to the estate we are planning in the natural surroundings of Nagano. Connecting families in the city with time in nature for their dogs — that is what the club is for.',
          ],
        },
        {
          type: 'cards',
          heading: 'Seven values we hold',
          items: [
            { title: 'Wellbeing', body: 'Physical, emotional and social health, considered for each individual dog.' },
            { title: 'Trust', body: 'Careful records and honest reporting — especially where you cannot see.' },
            { title: 'Nature', body: 'Earth underfoot, wind and changing seasons at the centre of every experience.' },
            { title: 'Compassion', body: 'We respect each dog’s choices and feelings, and never push.' },
            { title: 'Exclusivity', body: 'Membership lets us give every dog ample time and space.' },
            { title: 'Safety', body: 'Health, rest and compatibility come before any entitlement.' },
            { title: 'Personalised Care', body: 'Meals, exercise, training and rest planned for the individual.' },
          ],
        },
        {
          type: 'text',
          heading: 'What we will never do',
          paragraphs: [
            'We never use punishment, fear, intimidation or pain in training or handling, and we do not use aversive equipment such as choke chains or shock collars.',
            'Even when a membership has visits remaining, a dog’s condition, need for rest and our safety standards always come first.',
          ],
        },
        { type: 'note', tone: 'provisional', text: '“DOG WELLBEING CLUB” is a working name. The official name and logo will be updated once decided.' },
      ],
    },
  },

  '/wellbeing': {
    ja: {
      eyebrow: 'Wellbeing',
      title: '観察に基づく、ていねいなウェルビーイング。',
      lead: '動物福祉の考え方である「Five Domains Model（5 つの領域）」を参考に、栄養・環境・健康・行動的相互作用・精神状態を個別に見つめます。',
      description: 'Five Domains Model を参考にしたウェルビーイングの考え方と記録方法。',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          heading: '5 つの領域',
          items: [
            { title: '栄養 Nutrition', body: '食欲・飲水量・体重の変化を記録し、ご家庭での食事内容と給餌時間を尊重します。' },
            { title: '物理的環境 Environment', body: '温度・湿度・騒音・寝床など、落ち着いて過ごせる環境を整えます。' },
            { title: '健康 Health', body: '歩行・排泄・疲労・睡眠を観察し、異変があれば活動を中止し報告します。' },
            { title: '行動的相互作用 Behavioural Interactions', body: '他犬・人との関わり方を、無理のない範囲で本人のペースに合わせます。' },
            { title: '精神状態 Mental State', body: 'リラックス・ストレス・不安の兆候を観察し、安心できる時間を大切にします。' },
          ],
        },
        {
          type: 'text',
          heading: 'スコアではなく、観察記録を。',
          paragraphs: [
            '一頭ごとの状態は数値ひとつで表せるものではありません。私たちはスタッフによる観察記録を中心とし、根拠のない独自スコアや AI による自動判定を医学的評価として扱いません。',
            '健康に関する判断が必要な場合は、獣医師と連携します。',
          ],
        },
        {
          type: 'list',
          heading: '不調のサインに気づいたら',
          items: [
            '予約内容やプランにかかわらず、活動をただちに中止します',
            '静かな環境での休息を確保します',
            '担当責任者へ報告し、飼い主さまへご連絡します',
            '必要に応じて、提携する動物病院・獣医師と連携します',
          ],
        },
        { type: 'note', tone: 'info', text: '記録項目・評価方法は獣医師・行動の専門家の監修のもとで最終化する予定です。' },
      ],
    },
    en: {
      eyebrow: 'Wellbeing',
      title: 'Thoughtful wellbeing, grounded in observation.',
      lead: 'Guided by the Five Domains Model of animal welfare, we look individually at nutrition, environment, health, behavioural interactions and mental state.',
      description: 'Our approach to wellbeing, informed by the Five Domains Model.',
      hero: 'meadow',
      blocks: [
        {
          type: 'cards',
          heading: 'The five domains',
          items: [
            { title: 'Nutrition', body: 'We record appetite, water intake and weight, and respect your dog’s usual diet and feeding times.' },
            { title: 'Physical environment', body: 'Temperature, humidity, noise and bedding arranged so dogs can truly settle.' },
            { title: 'Health', body: 'We observe gait, elimination, fatigue and sleep, and stop activity and report at any sign of concern.' },
            { title: 'Behavioural interactions', body: 'Time with other dogs and people at each dog’s own pace — never forced.' },
            { title: 'Mental state', body: 'We watch for signs of relaxation, stress or anxiety and protect calm, secure time.' },
          ],
        },
        {
          type: 'text',
          heading: 'Observation, not scores.',
          paragraphs: [
            'A dog’s state cannot be captured in a single number. Our records centre on staff observation; we do not treat proprietary scores or automated AI judgements as medical assessments.',
            'Whenever a health judgement is needed, we work with veterinarians.',
          ],
        },
        {
          type: 'list',
          heading: 'When we notice signs of discomfort',
          items: [
            'Activity stops immediately, whatever the booking or plan',
            'We ensure rest in a quiet environment',
            'The responsible lead is informed and we contact you',
            'Where needed, we coordinate with partner veterinary clinics',
          ],
        },
        { type: 'note', tone: 'info', text: 'Recorded items and methods will be finalised with veterinary and behaviour specialists.' },
      ],
    },
  },

  '/facilities/nagano': {
    ja: {
      eyebrow: 'Nagano Estate',
      title: '長野の自然に計画する、複合ウェルビーイング施設。',
      lead: '宿泊、トレーニング、運動支援、広い屋外グラウンド、屋内運動施設、自然散策路を備えた複合施設を計画しています。',
      description: '長野県に計画中の複合施設の概要（計画段階）。',
      hero: 'forest',
      blocks: [
        { type: 'note', tone: 'provisional', text: '本施設は計画段階です。所在地・規模・設備・開業時期は未確定であり、掲載画像はすべてイメージです。完成済みの施設ではありません。' },
        {
          type: 'cards',
          heading: '計画中のエリア',
          items: [
            { title: 'ホテル棟', body: '個別の宿泊室を中心に、静かに休める環境を計画しています。' },
            { title: '屋外グラウンド', body: '天然の地形を生かした、安全管理された大型グラウンドを計画しています。' },
            { title: '屋内運動施設', body: '天候や気温に左右されない運動・トレーニング空間を計画しています。' },
            { title: '自然散策路', body: '季節を感じながら歩ける散策ルートを計画しています。' },
            { title: 'リハビリ・運動支援室', body: '獣医師との連携を前提とした運動支援の空間を計画しています。' },
            { title: '隔離・ケアルーム', body: '体調不良や感染症対策のための独立した空間を計画しています。' },
          ],
        },
        { type: 'image', variant: 'path', caption: 'イメージ：自然散策路（実際の施設写真ではありません）' },
        {
          type: 'text',
          heading: '確認中の事項',
          paragraphs: [
            '動物取扱業の登録、建築・用途に関する許認可、所管自治体との協議など、開業に必要な手続きは今後順次進めます。進捗はお知らせページでご案内します。',
          ],
        },
      ],
    },
    en: {
      eyebrow: 'Nagano Estate',
      title: 'A wellbeing estate planned in the nature of Nagano.',
      lead: 'We are planning an estate with private accommodation, training, movement support, a large outdoor ground, an indoor exercise hall and nature trails.',
      description: 'Overview of the estate planned in Nagano Prefecture (planning stage).',
      hero: 'forest',
      blocks: [
        { type: 'note', tone: 'provisional', text: 'This facility is at the planning stage. Location, scale, amenities and opening date are not confirmed, and all images are illustrative. The facility has not been built.' },
        {
          type: 'cards',
          heading: 'Planned areas',
          items: [
            { title: 'Hotel wing', body: 'Individual suites designed for quiet, restful stays.' },
            { title: 'Outdoor ground', body: 'A large, supervised ground that makes use of the natural terrain.' },
            { title: 'Indoor exercise hall', body: 'Space for exercise and training whatever the weather.' },
            { title: 'Nature trails', body: 'Walking routes to experience the seasons.' },
            { title: 'Movement & rehabilitation room', body: 'A space for movement support in coordination with veterinarians.' },
            { title: 'Isolation & care room', body: 'Separate rooms for dogs who are unwell and for infection control.' },
          ],
        },
        { type: 'image', variant: 'path', caption: 'Illustrative image: nature trail (not an actual photograph)' },
        {
          type: 'text',
          heading: 'Matters under review',
          paragraphs: [
            'Registration as an animal-handling business, building and land-use permits and consultations with local authorities will proceed in due course. Progress will be shared on our News page.',
          ],
        },
      ],
    },
  },

  '/facilities/tokyo-cafe': {
    ja: {
      eyebrow: 'Tokyo Lounge & Café',
      title: '東京の日常に、クラブの入口を。',
      lead: '都内に計画しているペットカフェは、会員さまと愛犬がくつろげるラウンジであり、長野への送迎の受付・引き渡し拠点です。',
      description: '東京都内に計画中のペットカフェ（会員ラウンジ・送迎拠点）の概要。',
      hero: 'lounge',
      blocks: [
        { type: 'note', tone: 'provisional', text: '所在地・営業時間・提供メニューは未確定です。掲載画像はイメージです。' },
        {
          type: 'cards',
          heading: '計画中の役割',
          items: [
            { title: 'メンバーズラウンジ', body: '予約制で、落ち着いた時間をお過ごしいただけるラウンジを計画しています。' },
            { title: '送迎の受付・引き渡し', body: '出発前の健康確認と、本人確認コードによる安全な引き渡しを行います。' },
            { title: 'コンシェルジュ相談', body: '入会相談やプログラムのご相談を対面で承ります。' },
          ],
        },
        { type: 'text', heading: '飲食の提供について', paragraphs: ['飲食の提供形態に応じて必要となる食品衛生上の許可等を確認のうえ、内容を決定します。'] },
      ],
    },
    en: {
      eyebrow: 'Tokyo Lounge & Café',
      title: 'The club’s doorway, in your Tokyo routine.',
      lead: 'Our planned café in central Tokyo will be a lounge for members and their dogs, and the check-in and hand-over point for transfers to Nagano.',
      description: 'Overview of the planned Tokyo lounge & café (members’ lounge and transfer hub).',
      hero: 'lounge',
      blocks: [
        { type: 'note', tone: 'provisional', text: 'Location, opening hours and menu are not yet confirmed. Images are illustrative.' },
        {
          type: 'cards',
          heading: 'Planned roles',
          items: [
            { title: 'Members’ lounge', body: 'A reservation-based lounge for unhurried time together.' },
            { title: 'Transfer check-in & hand-over', body: 'Pre-departure health checks and secure hand-over using a verification code.' },
            { title: 'Concierge consultations', body: 'Face-to-face consultations about membership and programmes.' },
          ],
        },
        { type: 'text', heading: 'Food and drink', paragraphs: ['The food and drink offering will be decided after confirming the food-hygiene permits required for the chosen format.'] },
      ],
    },
  },

  '/staff': {
    ja: {
      eyebrow: 'Our Team',
      title: '専門性と思いやりを備えたチームを。',
      lead: 'トレーナー、ケアスタッフ、送迎スタッフ、コンシェルジュ、そして連携する獣医師によるチームを準備しています。',
      description: 'スタッフ体制の考え方（採用準備中）。',
      hero: 'meadow',
      blocks: [
        { type: 'note', tone: 'provisional', text: 'スタッフ紹介は採用・体制確定後に掲載します。実在しない人物や資格を掲載することはありません。' },
        {
          type: 'cards',
          heading: '予定している役割',
          items: [
            { title: 'ドッグトレーナー', body: 'ポジティブ強化に基づくトレーニングを担当します。' },
            { title: 'ホテル・ケアスタッフ', body: '食事・休息・健康観察など滞在中の日常ケアを担当します。' },
            { title: 'リハビリ・運動支援スタッフ', body: '獣医師の指示・連携のもとで運動支援を行います。' },
            { title: '送迎スタッフ', body: '東京・長野間の安全な移動と休憩計画を担当します。' },
            { title: 'コンシェルジュ', body: '会員さまのご相談・ご予約を一元的にお手伝いします。' },
            { title: '提携獣医師', body: '診療行為は獣医師が行い、スタッフはその指示に従います。' },
          ],
        },
        { type: 'text', heading: '教育と資格', paragraphs: ['動物取扱責任者の配置、スタッフの研修計画、資格要件は法令・ガイドラインを確認のうえ定めます。'] },
      ],
    },
    en: {
      eyebrow: 'Our Team',
      title: 'A team of expertise and compassion.',
      lead: 'We are assembling trainers, care staff, transfer staff, concierges and partner veterinarians.',
      description: 'Our approach to staffing (recruitment in preparation).',
      hero: 'meadow',
      blocks: [
        { type: 'note', tone: 'provisional', text: 'Team profiles will be published once recruitment is complete. We will never feature fictitious people or qualifications.' },
        {
          type: 'cards',
          heading: 'Planned roles',
          items: [
            { title: 'Dog trainers', body: 'Training based on positive reinforcement.' },
            { title: 'Hotel & care staff', body: 'Daily care during stays — meals, rest and health observation.' },
            { title: 'Movement support staff', body: 'Exercise support under veterinary direction and coordination.' },
            { title: 'Transfer staff', body: 'Safe travel between Tokyo and Nagano, with planned rest stops.' },
            { title: 'Concierge', body: 'A single point of contact for consultations and bookings.' },
            { title: 'Partner veterinarians', body: 'Veterinary procedures are performed by veterinarians; staff follow their direction.' },
          ],
        },
        { type: 'text', heading: 'Training & qualifications', paragraphs: ['Responsible-person appointments, staff training and qualification requirements will be set after reviewing the relevant laws and guidelines.'] },
      ],
    },
  },

  '/careers': {
    ja: {
      eyebrow: 'Careers',
      title: '犬のウェルビーイングを、仕事に。',
      lead: '開業に向けて、ともにクラブをつくる仲間を募集する予定です。',
      description: '採用情報（開業準備中）。',
      hero: 'path',
      blocks: [
        { type: 'note', tone: 'provisional', text: '現在、具体的な募集は行っていません。募集開始時にこのページでお知らせします。' },
        {
          type: 'list',
          heading: '求める姿勢',
          items: ['犬の意思と個体差を尊重できること', '体罰や威圧に頼らない取り扱いを実践できること', '記録と報告を丁寧に行えること', '会員さまのプライバシーを守れること'],
        },
      ],
    },
    en: {
      eyebrow: 'Careers',
      title: 'Make dog wellbeing your work.',
      lead: 'We will be recruiting colleagues to help build the club ahead of opening.',
      description: 'Careers (pre-opening).',
      hero: 'path',
      blocks: [
        { type: 'note', tone: 'provisional', text: 'There are no open positions at present. Openings will be announced on this page.' },
        {
          type: 'list',
          heading: 'What we look for',
          items: ['Respect for each dog’s choices and individuality', 'Handling that never relies on punishment or intimidation', 'Careful record-keeping and reporting', 'A commitment to members’ privacy'],
        },
      ],
    },
  },

  '/company': {
    ja: {
      eyebrow: 'Company',
      title: '会社概要',
      lead: '運営会社の情報は、設立・登記の完了後に掲載します。',
      description: '運営会社の概要（設立準備中）。',
      blocks: [
        {
          type: 'table',
          rows: [
            ['運営会社', '未定（設立準備中）'],
            ['所在地', '未定'],
            ['代表者', '未定'],
            ['事業内容', '会員制ドッグウェルビーイング施設の運営（計画）'],
            ['第一種動物取扱業 登録', '未登録（開業前に登録予定。登録番号・有効期限・動物取扱責任者を掲載します）'],
            ['お問い合わせ', 'お問い合わせフォームより'],
          ],
        },
        { type: 'note', tone: 'provisional', text: '架空の会社情報・住所・登録番号は掲載しません。確定次第更新します。' },
      ],
    },
    en: {
      eyebrow: 'Company',
      title: 'Company',
      lead: 'Details of the operating company will be published once incorporation is complete.',
      description: 'Company information (in formation).',
      blocks: [
        {
          type: 'table',
          rows: [
            ['Operating company', 'TBD (in formation)'],
            ['Address', 'TBD'],
            ['Representative', 'TBD'],
            ['Business', 'Operation of a members-only dog wellbeing facility (planned)'],
            ['Animal-handling business registration (Type 1)', 'Not yet registered (registration number, expiry and responsible person will be shown once registered)'],
            ['Contact', 'Via the contact form'],
          ],
        },
        { type: 'note', tone: 'provisional', text: 'We do not publish fictitious company details, addresses or registration numbers. This page will be updated once confirmed.' },
      ],
    },
  },

  '/membership/guide': {
    ja: {
      eyebrow: 'How to Join',
      title: '入会のご案内',
      lead: '当クラブは承認制です。愛犬にとって無理のない環境であるかを、ご家族と一緒に丁寧に確認します。',
      description: '入会申請から会員アカウント有効化までの流れ。',
      hero: 'lounge',
      blocks: [
        {
          type: 'steps',
          heading: '入会までの流れ',
          items: [
            { title: '入会申請', body: 'ウェブサイトから、飼い主さまと愛犬の基本情報をお送りください。' },
            { title: '初回カウンセリング', body: 'コンシェルジュが生活環境やご希望を伺います（対面またはオンライン）。' },
            { title: '健康・行動状態の確認', body: 'ワクチン接種記録等の必要書類をご提出いただき、健康・行動面を確認します。' },
            { title: '体験利用（必要に応じて）', body: '環境に慣れるための体験利用をご案内する場合があります。' },
            { title: '審査', body: 'スタッフが、愛犬にとって安全で快適に過ごせるかを確認します。' },
            { title: 'ご契約・初回決済', body: '契約内容をご確認いただき、決済事業者の画面でお手続きいただきます。' },
            { title: '会員アカウント有効化', body: '会員ポータルのご利用を開始いただけます。' },
          ],
        },
        {
          type: 'list',
          heading: 'ご提出をお願いする書類（予定）',
          items: ['混合ワクチン接種証明', '狂犬病予防注射済証', 'かかりつけ動物病院の情報'],
        },
        {
          type: 'text',
          heading: 'お伺いしない情報',
          paragraphs: ['所得証明、資産情報、本人確認書類など、審査に不要な情報の提出は求めません。'],
        },
        { type: 'note', tone: 'info', text: '審査の結果、キャンセル待ちや入会をお見送りいただく場合があります。理由の詳細はお伝えできない場合があります。' },
      ],
    },
    en: {
      eyebrow: 'How to Join',
      title: 'How to join',
      lead: 'Membership is by approval. Together with you, we take care to confirm that the club will be a comfortable environment for your dog.',
      description: 'The steps from application to account activation.',
      hero: 'lounge',
      blocks: [
        {
          type: 'steps',
          heading: 'The path to membership',
          items: [
            { title: 'Application', body: 'Send us basic information about you and your dog through the website.' },
            { title: 'Initial consultation', body: 'A concierge learns about your lifestyle and wishes (in person or online).' },
            { title: 'Health & behaviour review', body: 'You provide documents such as vaccination records and we review health and behaviour.' },
            { title: 'Trial visit (if needed)', body: 'We may suggest a trial visit to help your dog settle in.' },
            { title: 'Review', body: 'Our team confirms your dog can stay safely and comfortably.' },
            { title: 'Contract & first payment', body: 'Review the contract and complete payment on our payment provider’s secure page.' },
            { title: 'Account activation', body: 'You can start using the members’ portal.' },
          ],
        },
        {
          type: 'list',
          heading: 'Documents we will ask for (planned)',
          items: ['Combination vaccine certificate', 'Rabies vaccination certificate', 'Details of your regular veterinary clinic'],
        },
        {
          type: 'text',
          heading: 'What we do not ask for',
          paragraphs: ['We never request proof of income, asset information or identity documents that are unnecessary for review.'],
        },
        { type: 'note', tone: 'info', text: 'Following review, you may be placed on a waitlist or we may be unable to offer membership. We may not be able to share detailed reasons.' },
      ],
    },
  },
};
