import type { LocalizedPage } from './types';

const draftJa = '【ドラフト】本文書は法務・専門家による確認前の草案です。正式版の公開前に、弁護士等の確認を経て内容を確定します。';
const draftEn = 'DRAFT — this document has not yet been reviewed by legal professionals. It will be finalised after review before publication. The Japanese version prevails.';
const UPDATED = '2026-11-28';

export const legalPages: Record<string, LocalizedPage> = {
  '/legal/privacy': {
    ja: {
      eyebrow: 'Privacy Policy',
      title: 'プライバシーポリシー（草案）',
      lead: '当クラブは、個人情報の保護に関する法律（個人情報保護法）その他の関係法令・ガイドラインを遵守し、個人情報を適切に取り扱います。',
      description: 'プライバシーポリシー（草案）。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa },
        { type: 'text', heading: '1. 事業者', paragraphs: ['事業者名・住所・代表者：未定（設立後に記載）', '個人情報保護管理責任者：未定（選任後に記載）'] },
        {
          type: 'list',
          heading: '2. 取得する情報',
          items: [
            '飼い主さまの情報：氏名、連絡先（メールアドレス・電話番号）、お住まいの地域、ご家族アカウントの情報',
            '愛犬の情報：名前、犬種、生年月日、健康・ワクチン接種記録、行動特性等（飼い主さまと関連付けられるため、個人情報と同等に保護します）',
            '契約・決済の情報：契約内容、請求・支払い履歴（クレジットカード番号・セキュリティコードは当クラブでは保存せず、決済事業者が取り扱います）',
            '利用の記録：予約・滞在・送迎・メッセージの記録、ログイン履歴等',
            '写真・動画：滞在中にスタッフが撮影したもの',
          ],
        },
        {
          type: 'list',
          heading: '3. 利用目的',
          items: [
            '入会審査、会員契約の締結・履行',
            '予約の受付、宿泊・トレーニング・送迎等のサービス提供',
            '愛犬の健康・安全の確保、緊急時の連絡、動物病院との連携',
            '料金の請求・決済',
            'お問い合わせへの対応',
            'サービス改善のための統計的分析（個人を識別できない形で行います）',
            '任意の同意をいただいた場合に限り：お知らせ・ご案内メールの送信、写真の広告・SNS 等への掲載',
          ],
        },
        { type: 'text', heading: '4. 任意同意の区別', paragraphs: ['広告・メールマーケティング・SNS への写真掲載などの任意の同意は、サービス提供に必要な契約上の同意とは区別して取得し、いつでも撤回できます。撤回してもサービス提供には影響しません。'] },
        { type: 'text', heading: '5. 第三者提供', paragraphs: ['法令に基づく場合等を除き、ご本人の同意なく個人データを第三者に提供しません。緊急時に愛犬の生命・身体の保護のため動物病院へ情報を提供する場合の取扱いは、会員契約規約に定めます。'] },
        { type: 'text', heading: '6. 業務の委託', paragraphs: ['クラウドサービス、決済、メール配信等の業務を外部事業者に委託する場合があります。委託先は適切に選定し、必要かつ適切な監督を行います。委託先の一覧は確定後に掲載します。'] },
        { type: 'text', heading: '7. 外国にある第三者への提供', paragraphs: ['外国に所在する事業者のサービスを利用する場合、個人情報保護法第 28 条に基づき、移転先の国名、当該国の個人情報保護制度、移転先が講ずる措置等の情報を提供し、必要な同意の取得または体制整備を行います。（具体的な事業者・国名は確定後に記載）'] },
        { type: 'list', heading: '8. 安全管理措置', items: ['組織的安全管理措置：責任者の設置、取扱規程の整備、漏えい等事案への対応体制', '人的安全管理措置：従業者への教育、秘密保持', '物理的安全管理措置：取扱区域の管理、機器・書類の盗難防止', '技術的安全管理措置：アクセス制御、多要素認証、通信・保存データの暗号化、アクセスログの記録・監視', '外的環境の把握：外国でデータを取り扱う場合の制度の把握'] },
        { type: 'text', heading: '9. 開示等の請求', paragraphs: ['保有個人データの利用目的の通知、開示、訂正・追加・削除、利用停止・消去、第三者提供の停止、第三者提供記録の開示のご請求は、お問い合わせ窓口にて承ります。ご本人確認のうえ、法令に従い対応します。'] },
        { type: 'text', heading: '10. 保存期間', paragraphs: ['個人情報は利用目的の達成に必要な期間、または法令で定められた期間保存し、不要となったものは遅滞なく消去します（データ保持方針に従います）。'] },
        { type: 'text', heading: '11. Cookie 等', paragraphs: ['Cookie 等の利用および外部送信については「Cookie・外部送信について」をご覧ください。'] },
        { type: 'text', heading: '12. 改定', paragraphs: ['本ポリシーを改定する場合は、本ページでお知らせします。重要な変更の場合は、必要に応じて改めて同意をいただきます。'] },
        { type: 'text', heading: '13. お問い合わせ窓口', paragraphs: ['未定（設立後に記載）。現在はお問い合わせフォームよりご連絡ください。'] },
      ],
    },
    en: {
      eyebrow: 'Privacy Policy',
      title: 'Privacy Policy (draft)',
      lead: 'We handle personal information appropriately in accordance with Japan’s Act on the Protection of Personal Information (APPI) and related laws and guidelines.',
      description: 'Privacy Policy (draft).',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn },
        { type: 'text', heading: '1. Business operator', paragraphs: ['Name, address and representative: TBD (to be added after incorporation).', 'Personal information protection manager: TBD.'] },
        { type: 'list', heading: '2. Information we collect', items: [
          'About owners: name, contact details (email, phone), area of residence, family account details',
          'About dogs: name, breed, date of birth, health and vaccination records, behavioural traits (protected as personal information because it is linked to owners)',
          'Contracts and payments: contract terms, billing and payment history (card numbers and security codes are never stored by us; they are handled by our payment provider)',
          'Usage records: bookings, stays, transfers, messages and sign-in history',
          'Photos and videos taken by staff during stays',
        ] },
        { type: 'list', heading: '3. Purposes of use', items: [
          'Membership review and the conclusion and performance of membership contracts',
          'Accepting bookings and providing stays, training, transfers and other services',
          'Protecting your dog’s health and safety, emergency contact and coordination with veterinary clinics',
          'Billing and payment',
          'Responding to enquiries',
          'Statistical analysis to improve services (in a form that does not identify individuals)',
          'Only with your optional consent: news and invitations by email, and use of photos in advertising or social media',
        ] },
        { type: 'text', heading: '4. Optional consent', paragraphs: ['Optional consents such as advertising, email marketing and social-media use of photos are obtained separately from the consents required to provide the service, and can be withdrawn at any time without affecting the service.'] },
        { type: 'text', heading: '5. Provision to third parties', paragraphs: ['Except where permitted by law, we do not provide personal data to third parties without consent. Provision of information to veterinary clinics to protect a dog’s life in an emergency will be set out in the Membership Agreement.'] },
        { type: 'text', heading: '6. Outsourcing', paragraphs: ['We may outsource cloud hosting, payments, email delivery and similar operations. Contractors are selected carefully and supervised appropriately. A list will be published once confirmed.'] },
        { type: 'text', heading: '7. Transfers to third parties in foreign countries', paragraphs: ['Where we use services of operators located outside Japan, we will provide the information required under Article 28 of the APPI — including the country, its personal-information protection system and the measures taken by the recipient — and obtain consent or establish the required framework. (Specific providers and countries will be listed once confirmed.)'] },
        { type: 'list', heading: '8. Security measures', items: ['Organisational: a responsible manager, handling rules and an incident-response framework', 'Human: staff training and confidentiality', 'Physical: control of handling areas and prevention of theft of devices and documents', 'Technical: access control, multi-factor authentication, encryption in transit and at rest, access logging and monitoring', 'Understanding the external environment where data is handled abroad'] },
        { type: 'text', heading: '9. Requests for disclosure etc.', paragraphs: ['Requests for notification of purposes, disclosure, correction, suspension of use, deletion, cessation of third-party provision, or disclosure of third-party provision records may be made through our contact point. We respond in accordance with the law after verifying identity.'] },
        { type: 'text', heading: '10. Retention', paragraphs: ['Personal information is retained for as long as necessary for its purposes or as required by law, and deleted without delay once no longer needed, in line with our data retention policy.'] },
        { type: 'text', heading: '11. Cookies', paragraphs: ['See “Cookies & External Transmission”.'] },
        { type: 'text', heading: '12. Changes', paragraphs: ['Changes will be announced on this page; for material changes we will seek renewed consent where required.'] },
        { type: 'text', heading: '13. Contact', paragraphs: ['TBD (to be added after incorporation). Please use the contact form for now.'] },
      ],
    },
  },

  '/legal/terms': {
    ja: {
      eyebrow: 'Terms of Use',
      title: '利用規約（草案）',
      lead: '本規約は、当ウェブサイトおよび関連サービスのご利用条件を定めるものです。',
      description: '利用規約（草案）。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa },
        { type: 'list', heading: '主な規定項目（予定）', items: ['適用範囲', 'アカウントの管理（パスワードの共有禁止、家族アカウントは個別 ID で発行）', '禁止事項（不正アクセス、他会員の情報の取得、虚偽の申請等）', '知的財産権', '免責・責任の制限（消費者契約法に反しない範囲）', 'サービスの変更・停止', '規約の変更', '準拠法・管轄'] },
        { type: 'text', paragraphs: ['詳細な条文は、専門家の確認を経て掲載します。'] },
      ],
    },
    en: {
      eyebrow: 'Terms of Use',
      title: 'Terms of Use (draft)',
      lead: 'These terms set out the conditions for using this website and related services.',
      description: 'Terms of Use (draft).',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn },
        { type: 'list', heading: 'Planned provisions', items: ['Scope', 'Account management (no password sharing; family members receive individual IDs)', 'Prohibited conduct (unauthorised access, obtaining other members’ information, false applications, etc.)', 'Intellectual property', 'Disclaimers and limitation of liability (within the limits of the Consumer Contract Act)', 'Changes to or suspension of services', 'Changes to these terms', 'Governing law and jurisdiction'] },
        { type: 'text', paragraphs: ['Full provisions will be published after professional review.'] },
      ],
    },
  },

  '/legal/membership-agreement': {
    ja: {
      eyebrow: 'Membership Agreement',
      title: '会員契約規約（草案）',
      lead: '会員契約の内容は、契約時点のプランバージョンに基づいて定まります。',
      description: '会員契約規約（草案）。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa },
        { type: 'list', heading: '主な規定項目（予定）', items: ['入会審査と契約の成立', '会費・入会金・追加料金・支払い方法', '契約期間と自動更新の条件', 'プラン変更・休会・退会（退会手続きに不要な障壁を設けません）', '利用権限と、施設収容能力・犬の体調・安全基準の優先', '健康書類の提出と有効期限', '緊急時の対応と動物病院への連携・費用負担', '写真・動画の取扱い（会員向け公開・社内記録・広告利用の同意の区別）', '決済失敗時の取扱い（滞在中の犬のケアは停止しません）', 'プラン改定時の既存契約の取扱い（契約時バージョンを維持）'] },
      ],
    },
    en: {
      eyebrow: 'Membership Agreement',
      title: 'Membership Agreement (draft)',
      lead: 'Your membership terms are fixed by the plan version in effect when you sign.',
      description: 'Membership Agreement (draft).',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn },
        { type: 'list', heading: 'Planned provisions', items: ['Membership review and formation of contract', 'Fees, enrolment fee, additional charges and payment methods', 'Contract term and auto-renewal conditions', 'Plan changes, suspension and cancellation (no unnecessary obstacles to cancelling)', 'Entitlements, and the priority of capacity, the dog’s condition and safety standards', 'Health documents and their validity', 'Emergency response, coordination with veterinary clinics and costs', 'Photos and videos (separate consent for member sharing, internal records and advertising)', 'Failed payments (care for dogs currently staying is never suspended)', 'Plan revisions and existing contracts (your signed version is maintained)'] },
      ],
    },
  },

  '/legal/cancellation': {
    ja: {
      eyebrow: 'Cancellation Policy',
      title: 'キャンセルポリシー（草案）',
      lead: 'キャンセル時の利用回数の返還・消費、キャンセル料金は、ご契約のプランバージョンの条件に従います。',
      description: 'キャンセルポリシー（草案）。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa },
        { type: 'list', heading: '基本方針（予定）', items: ['所定の期限までのキャンセル：仮確保した利用回数を返還', '期限後のキャンセル・無断不参加：利用回数の消費またはキャンセル料金（金額・期限は未定）', '施設都合・天候・愛犬の体調による福祉上の中止：利用回数を返還し、キャンセル料金はいただきません', '具体的な期限・料率は、プラン確定後に掲載します'] },
      ],
    },
    en: {
      eyebrow: 'Cancellation Policy',
      title: 'Cancellation Policy (draft)',
      lead: 'Refund or consumption of entitlements, and any cancellation fees, follow the terms of your plan version.',
      description: 'Cancellation Policy (draft).',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn },
        { type: 'list', heading: 'Planned principles', items: ['Cancellation before the deadline: reserved entitlements are returned', 'Late cancellation or no-show: entitlement consumed or a cancellation fee (amounts and deadlines TBD)', 'Cancellation for facility reasons, weather or the dog’s welfare: entitlements returned, no fee', 'Specific deadlines and rates will be published once plans are finalised'] },
      ],
    },
  },

  '/legal/tokushoho': {
    ja: {
      eyebrow: 'Legal Notice',
      title: '特定商取引法に基づく表記（草案）',
      lead: '正式な販売開始前に、すべての項目を確定して掲載します。',
      description: '特定商取引法に基づく表記（草案）。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa + ' 現在、販売・申込みの受付（契約の締結）は行っていません。' },
        {
          type: 'table',
          rows: [
            ['販売事業者', '未定'],
            ['運営責任者', '未定'],
            ['所在地', '未定'],
            ['電話番号', '未定'],
            ['メールアドレス', '未定'],
            ['販売価格', '各プランページに表示（未定）'],
            ['商品代金以外の必要料金', '未定（追加利用料金・送迎料金等）'],
            ['支払方法', 'クレジットカード等（決済事業者のホスト型決済画面を利用予定）'],
            ['支払時期', '未定'],
            ['役務の提供時期', '未定'],
            ['契約期間・自動更新', '未定'],
            ['解約・返品に関する事項', 'キャンセルポリシー・会員契約規約に記載（未定）'],
          ],
        },
      ],
    },
    en: {
      eyebrow: 'Legal Notice',
      title: 'Notice under the Specified Commercial Transactions Act (draft)',
      lead: 'All items will be finalised before sales begin.',
      description: 'Notice under the Specified Commercial Transactions Act (draft).',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn + ' We are not currently selling or concluding contracts.' },
        {
          type: 'table',
          rows: [
            ['Seller', 'TBD'],
            ['Responsible person', 'TBD'],
            ['Address', 'TBD'],
            ['Phone', 'TBD'],
            ['Email', 'TBD'],
            ['Prices', 'Shown on plan pages (TBD)'],
            ['Additional charges', 'TBD (additional usage, transfers, etc.)'],
            ['Payment methods', 'Credit card, etc. (via the payment provider’s hosted checkout, planned)'],
            ['Payment timing', 'TBD'],
            ['Service delivery', 'TBD'],
            ['Contract term & auto-renewal', 'TBD'],
            ['Cancellation', 'See Cancellation Policy and Membership Agreement (TBD)'],
          ],
        },
      ],
    },
  },

  '/legal/external-transmission': {
    ja: {
      eyebrow: 'Cookies & External Transmission',
      title: 'Cookie・外部送信について',
      lead: '当ウェブサイトで利用する Cookie と、利用者の端末から外部へ送信される情報について説明します。',
      description: 'Cookie の利用と外部送信に関する説明。',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftJa },
        {
          type: 'table',
          heading: '現在利用している Cookie',
          rows: [
            ['認証用 Cookie（会員ログイン時のみ）', 'ログイン状態の維持のため。HttpOnly・Secure・SameSite 属性を設定します。送信先：当サイトおよび認証基盤（Supabase）'],
          ],
        },
        { type: 'text', heading: 'アクセス解析・広告', paragraphs: ['現在、アクセス解析ツール・広告タグ・SNS ボタン等の外部サービスは導入していません。導入する場合は、送信先・送信される情報・利用目的を本ページに掲載し、必要に応じて同意を取得します。'] },
        { type: 'text', heading: 'フォント', paragraphs: ['ウェブフォントは当サイトのサーバーから配信しており、閲覧時に外部のフォント配信サービスへ情報は送信されません。'] },
      ],
    },
    en: {
      eyebrow: 'Cookies & External Transmission',
      title: 'Cookies & External Transmission',
      lead: 'This page explains the cookies we use and any information sent from your device to external parties.',
      description: 'Our use of cookies and external transmission of information.',
      legalDraft: true,
      updated: UPDATED,
      blocks: [
        { type: 'note', tone: 'provisional', text: draftEn },
        { type: 'table', heading: 'Cookies currently in use', rows: [['Authentication cookies (members only, after sign-in)', 'To keep you signed in. Set with HttpOnly, Secure and SameSite attributes. Recipients: this site and our authentication provider (Supabase)']] },
        { type: 'text', heading: 'Analytics and advertising', paragraphs: ['We currently use no analytics tools, advertising tags or social-media buttons. If introduced, recipients, data sent and purposes will be listed here and consent obtained where required.'] },
        { type: 'text', heading: 'Fonts', paragraphs: ['Web fonts are served from our own servers; no information is sent to external font services when you browse.'] },
      ],
    },
  },
};
