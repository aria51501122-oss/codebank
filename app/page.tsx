import CopyButton from './components/CopyButton'

const REFERRAL_URL =
  'https://ssl.pc.moppy.jp/entry/regist.php?s=e5960039be0c09b6e7a8e8b2f0d1&tag=e5960039be0c09b6e7a8e8b2f0d1'

const STEPS = [
  {
    num: '1',
    title: '招待コードをコピー',
    desc: '上のボタンを押して招待コード「beWuA1b7」をコピーします。',
  },
  {
    num: '2',
    title: 'モッピー登録ページを開く',
    desc: '「今すぐ無料登録」ボタンからモッピーの新規登録ページにアクセスします。',
  },
  {
    num: '3',
    title: '招待コードを入力して登録',
    desc: '登録フォームの「招待コード」欄に「beWuA1b7」をペーストして登録を完了します。',
  },
  {
    num: '4',
    title: 'ボーナスポイントを受け取る',
    desc: '登録完了後、入会ボーナスポイントが自動で付与されます。',
  },
]

const FAQS = [
  {
    q: '招待コードはどこに入力しますか？',
    a: 'モッピーの新規会員登録フォームの中にある「招待コード」入力欄に「beWuA1b7」と入力してください。登録完了後にボーナスポイントが付与されます。',
  },
  {
    q: '招待コードを使うと何ポイントもらえますか？',
    a: '時期やキャンペーンにより変動しますが、招待コード利用で入会ボーナスポイントを獲得できます。さらに登録後30日以内に一定条件を達成するとポイントが追加でもらえるキャンペーンも実施されています。',
  },
  {
    q: '登録は無料ですか？',
    a: 'はい、モッピーへの登録は完全無料です。年会費・月会費などの維持費は一切かかりません。',
  },
  {
    q: 'ポイントはいつ反映されますか？',
    a: '案件の種類により異なります。ショッピング案件は購入確認後数日〜数週間、クレジットカード発行などは審査・発行完了後に反映されます。',
  },
  {
    q: 'スマホからでも利用できますか？',
    a: 'はい。モッピーは公式スマホアプリ（iOS / Android）を提供しており、PC・スマホどちらからでも快適に利用できます。',
  },
  {
    q: 'モッピーは安全ですか？',
    a: 'モッピーはGMOインターネットグループの子会社が運営する上場グループのサービスです。プライバシーマーク取得済みで、SSL通信による暗号化も実施されており、安心してご利用いただけます。',
  },
]

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'モッピー招待コード【2026年最新】beWuA1b7 | コードバンク',
            description:
              'モッピーの招待コード「beWuA1b7」を無料配布中。2026年最新の紹介コードで登録すると入会ボーナスポイントがもらえます。',
            url: 'https://codebank.vercel.app',
          }),
        }}
      />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-800">
            <span className="text-orange-500">Code</span>Bank
          </span>
          <a
            href={REFERRAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            無料登録
          </a>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pb-16">

        {/* Hero */}
        <section className="text-center pt-10 pb-8">
          <div className="inline-block bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wide">
            2026年最新・動作確認済み
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 leading-tight">
            モッピー招待コード
            <br />
            <span className="text-orange-500">【2026年最新】</span>
          </h1>
          <p className="text-gray-600 text-sm mb-8">
            下のコードをコピーして登録すると
            <br />
            <strong className="text-gray-800">入会ボーナスポイント</strong>がもらえます
          </p>

          <CopyButton />

          <div className="mt-6">
            <a
              href={REFERRAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full max-w-sm py-4 px-8 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-xl font-bold shadow-lg shadow-green-200 hover:shadow-green-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              今すぐ無料登録 →
            </a>
            <p className="text-xs text-gray-400 mt-2">登録・利用ともに完全無料</p>
          </div>
        </section>

        {/* Trust badges */}
        <section className="grid grid-cols-3 gap-3 mb-10">
          {[
            { icon: '🔒', label: '完全無料' },
            { icon: '🏆', label: '2,000万人利用' },
            { icon: '💴', label: '1pt=1円' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100"
            >
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-xs font-semibold text-gray-700">{label}</div>
            </div>
          ))}
        </section>

        {/* How to use */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-extrabold text-gray-900 mb-5">
            招待コードの使い方
          </h2>
          <ol className="space-y-4">
            {STEPS.map((step) => (
              <li key={step.num} className="flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
                  {step.num}
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{step.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* SEO Article: Moppy features */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-extrabold text-gray-900 mb-5">
            モッピーとは？特徴・メリットを徹底解説
          </h2>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-5">
            <p>
              モッピーは、2001年に株式会社セレスがサービスを開始した
              <strong>国内最大級のポイントサイト</strong>です。
              2024年時点で累計会員数が2,000万人を超え、安定した運営実績と高い信頼性を誇ります。
              GMOインターネットグループとの提携により、セキュリティや個人情報保護も万全の体制が整っています。
            </p>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                ポイントの稼ぎ方
              </h3>
              <p className="mb-3">
                モッピーでは、日常の様々な場面でポイントを獲得できます。
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold flex-shrink-0">●</span>
                  <span>
                    <strong>クレジットカード・サービス申込み：</strong>
                    数百〜数万ポイントの高単価案件が豊富。副収入を目的とする方に最も人気の稼ぎ方です。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold flex-shrink-0">●</span>
                  <span>
                    <strong>ネットショッピング：</strong>
                    楽天市場・Amazon・Yahoo!ショッピングなど1,000店舗以上がモッピー経由で最大30%ポイント還元。
                    普段の買い物をモッピー経由に変えるだけで毎月数百〜数千円の節約につながります。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold flex-shrink-0">●</span>
                  <span>
                    <strong>アプリダウンロード・ゲーム：</strong>
                    スマホアプリのインストールや、ゲームのプレイ、動画視聴でもポイント獲得が可能。
                    スキマ時間を活用してコツコツ貯められます。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold flex-shrink-0">●</span>
                  <span>
                    <strong>アンケート回答：</strong>
                    短いアンケートに答えるだけで1〜数十ポイントが獲得できます。
                    通勤・通学中などの短い時間で手軽に取り組めます。
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold flex-shrink-0">●</span>
                  <span>
                    <strong>友達紹介（招待）：</strong>
                    友人をモッピーに紹介するとお互いにボーナスポイントがもらえます。
                    招待コードを使って登録することで、通常よりも多くのポイントを最初から受け取れます。
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                ポイントの交換先
              </h3>
              <p className="mb-2">
                貯まったポイントは<strong>1ポイント＝1円</strong>で各種サービスに交換できます。
                最低交換額は300円相当からと低く設定されており、コツコツ貯めたポイントも無駄なく活用できます。
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { label: '現金振込', desc: '銀行口座に直接キャッシュバック' },
                  { label: '電子マネー', desc: 'Suica・楽天Edyなど' },
                  { label: 'ギフト券', desc: 'Amazonギフト・iTunesカード' },
                  { label: '他ポイント', desc: 'Tポイント・ANAマイルなど' },
                ].map(({ label, desc }) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <p className="font-bold text-gray-800">{label}</p>
                    <p className="text-gray-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                安全性・信頼性について
              </h3>
              <p>
                モッピーはSSLによる通信暗号化を実施しており、プライバシーマークも取得済みです。
                運営会社の株式会社セレスは東証グロース市場上場企業であり、長年にわたって安定したサービスを提供しています。
                登録・利用は完全無料で、退会も自由にできるため、リスクなしで試すことができます。
              </p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
              <p className="text-sm font-bold text-orange-800 mb-1">
                招待コードで登録するメリット
              </p>
              <p className="text-xs text-orange-700">
                招待コード「beWuA1b7」を使って登録すると、通常登録よりも多くの入会ボーナスポイントが獲得できます。
                登録後すぐにポイントを貯め始められるので、まずは招待コードを入力して登録することをおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-extrabold text-gray-900 mb-5">
            よくある質問
          </h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className="font-bold text-sm text-gray-900 mb-1.5 flex gap-2">
                  <span className="text-orange-500 flex-shrink-0">Q.</span>
                  {q}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed pl-6">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-8 text-center text-white shadow-lg">
          <p className="text-sm font-medium opacity-90 mb-1">招待コード：beWuA1b7</p>
          <h2 className="text-xl font-extrabold mb-2">今すぐ無料登録して</h2>
          <p className="text-base font-bold mb-6">ボーナスポイントをゲット！</p>
          <a
            href={REFERRAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-green-700 font-extrabold py-4 px-10 rounded-2xl text-lg shadow-lg hover:bg-gray-50 hover:-translate-y-0.5 transition-all duration-200"
          >
            モッピーに無料登録 →
          </a>
          <p className="text-xs opacity-70 mt-4">登録・利用ともに完全無料</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center text-xs text-gray-400 space-y-1">
          <p className="font-bold text-gray-600">コードバンク（Codebank）</p>
          <p>当サイトはモッピーのアフィリエイトプログラムを利用しています。</p>
          <p>掲載情報は2026年時点のものです。最新情報は公式サイトをご確認ください。</p>
        </div>
      </footer>
    </>
  )
}
