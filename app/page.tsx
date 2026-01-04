import Link from "next/link";

export default function Page() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <Header />
            <main>
                <HeroSection />
                <FeaturesSection />
                <TestimonialsSection />
                <PricingSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}

// -----------------------------------------------------------------------------
// Component: Header
// -----------------------------------------------------------------------------
function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2">
                    {/* Logo Icon (Simple RC Car Outline) */}
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2h-2m-6 0h6m-6 0a2 2 0 100 4 2 2 0 000-4m6 0a2 2 0 100 4 2 2 0 000-4"
                            />
                        </svg>
                    </div>
                    <span className="text-lg font-bold tracking-tight text-slate-900">
                        RC MiniCity
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <Link href="#features" className="hover:text-blue-600 transition-colors">
                        機能
                    </Link>
                    <Link
                        href="#testimonials"
                        className="hover:text-blue-600 transition-colors"
                    >
                        お客様の声
                    </Link>
                    <Link href="#pricing" className="hover:text-blue-600 transition-colors">
                        料金
                    </Link>
                    <Link href="#contact" className="hover:text-blue-600 transition-colors">
                        お問い合わせ
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link
                        href="#contact"
                        className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        無料で体験する
                    </Link>
                </div>
            </div>
        </header>
    );
}

// -----------------------------------------------------------------------------
// Component: Hero Section
// -----------------------------------------------------------------------------
function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
                    {/* Left Content */}
                    <div className="max-w-2xl">
                        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-tight">
                            壊れても学びになる。
                            <br />
                            <span className="text-blue-600">ラジコン</span>で
                            <br />
                            “考える力”を育てる。
                        </h1>
                        <p className="mb-8 text-lg text-slate-600 sm:text-xl leading-relaxed">
                            RC MiniCityは、ラジコンの修理・改造を通じて、
                            <br className="hidden sm:block" />
                            地域の循環と子どもの探究心をつなぐAI駆動型プラットフォーム。
                            <br />
                            壊して、直して、仕組みを理解する体験を一元管理します。
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <Link
                                href="#contact"
                                className="inline-flex h-12 items-center justify-center rounded-xl bg-orange-500 px-8 text-base font-bold text-white shadow-lg transition-all hover:bg-orange-600 hover:shadow-xl hover:-translate-y-0.5"
                            >
                                無料で体験する
                            </Link>
                            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                                <CheckIcon className="h-4 w-4 text-green-500" />
                                <span>クレカ登録不要</span>
                                <span className="mx-1 text-slate-300">|</span>
                                <CheckIcon className="h-4 w-4 text-green-500" />
                                <span>3分で開始</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content: Mockup Dashboard */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                        {/* Abstract Background Blobs */}
                        <div className="absolute -top-12 -right-12 -z-10 h-72 w-72 rounded-full bg-blue-100 opacity-70 blur-3xl mix-blend-multiply animate-blob"></div>
                        <div className="absolute -bottom-12 -left-12 -z-10 h-72 w-72 rounded-full bg-orange-100 opacity-70 blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>

                        {/* Dashboard Card UI */}
                        <div className="relative rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-2xl backdrop-blur-sm">
                            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-slate-100 p-1">
                                        <div className="h-full w-full rounded-full bg-blue-500/20"></div>
                                    </div>
                                    <div>
                                        <div className="h-2.5 w-24 rounded bg-slate-800"></div>
                                        <div className="mt-1 h-2 w-16 rounded bg-slate-400"></div>
                                    </div>
                                </div>
                                <div className="h-8 w-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">
                                    AI
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* Mock Chart / Stats */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="rounded-xl bg-slate-50 p-4">
                                        <div className="mb-2 h-2 w-12 rounded bg-slate-400"></div>
                                        <div className="h-6 w-10 rounded bg-blue-600"></div>
                                    </div>
                                    <div className="rounded-xl bg-slate-50 p-4">
                                        <div className="mb-2 h-2 w-12 rounded bg-slate-400"></div>
                                        <div className="h-6 w-10 rounded bg-orange-500"></div>
                                    </div>
                                </div>

                                {/* Mock List */}
                                <div className="rounded-xl border border-slate-100 bg-white p-4">
                                    <div className="mb-3 flex items-center justify-between">
                                        <div className="h-2.5 w-20 rounded bg-slate-800"></div>
                                        <div className="h-2.5 w-8 rounded bg-slate-200"></div>
                                    </div>
                                    <div className="space-y-2">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className={`h-2 w-2 rounded-full ${i === 1 ? 'bg-green-400' : 'bg-slate-300'}`}></div>
                                                <div className="h-2 flex-1 rounded bg-slate-100"></div>
                                                <div className="h-2 w-8 rounded bg-slate-100"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// -----------------------------------------------------------------------------
// Component: Features Section
// -----------------------------------------------------------------------------
function FeaturesSection() {
    const features = [
        {
            title: "AIで“学びの設計”を自動化",
            desc: "子ども一人ひとりの興味や段階に合わせて、AIが最適な修理・改造の教材ステップを生成します。",
            points: [
                "複雑な構造もわかりやすく手順化",
                "つまずきポイントを先回りしてアドバイス",
                "安全に配慮した工具選びをサポート",
            ],
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            ),
            color: "blue",
        },
        {
            title: "故障・修理ログで“成長が見える化”",
            desc: "「どこが壊れて、どう直したか」をデジタル記録。失敗の数だけ賢くなるプロセスを可視化します。",
            points: [
                "写真とテキストで簡単ログ保存",
                "スキル習得バッジでモチベーションUP",
                "過去の履歴から自分の成長を実感",
            ],
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            color: "orange",
        },
        {
            title: "地域のリユース循環を“募集・管理”",
            desc: "使わなくなったパーツや車体を地域で循環。寄付の募集や管理をアプリ上で完結できます。",
            points: [
                "不要なラジコンを簡単に出品・譲渡",
                "地域のリサイクルステーションと連携",
                "分解・分類ステータスをリアルタイム共有",
            ],
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            ),
            color: "green",
        },
    ];

    return (
        <section id="features" className="bg-slate-50 py-20 lg:py-28">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
                        テクノロジーが、
                        <br className="md:hidden" />
                        「知りたい」を加速させる。
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-slate-600">
                        ただ遊ぶだけじゃない。RC MiniCityは、遊びの中にエンジニアリングの基礎と
                        サステナブルな視点を自然に取り入れるための機能が満載です。
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                        >
                            <div
                                className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl fill-current text-white shadow-md ${feature.color === "blue"
                                        ? "bg-blue-600"
                                        : feature.color === "orange"
                                            ? "bg-orange-500"
                                            : "bg-green-500"
                                    }`}
                            >
                                {feature.icon}
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900">
                                {feature.title}
                            </h3>
                            <p className="mb-6 text-slate-600 leading-relaxed">
                                {feature.desc}
                            </p>
                            <ul className="space-y-2">
                                {feature.points.map((point, j) => (
                                    <li key={j} className="flex items-start gap-2 text-sm text-slate-500">
                                        <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${feature.color === "blue" ? "text-blue-500" : feature.color === "orange" ? "text-orange-500" : "text-green-500"
                                            }`} />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// -----------------------------------------------------------------------------
// Component: Testimonials Section
// -----------------------------------------------------------------------------
function TestimonialsSection() {
    const testimonials = [
        {
            text: "最初は「本当に直せるの？」と不安でしたが、AIガイドの手順がとても具体的で驚きました。息子が自分で工具を選んで修理する姿に成長を感じています。",
            name: "佐藤 さゆり",
            role: "小学4年生の保護者",
        },
        {
            text: "地域の不要なラジコンを集めて修理するイベントで導入しました。部品の管理がスマホで完結するので、ボランティアの連携が劇的にスムーズになりました。",
            name: "田中 健一",
            role: "NPO法人 代表理事",
        },
        {
            text: "失敗してもログが残るのがいいですね。「次はどう工夫するか」を子供たちが自分から話し合うようになり、プログラミング的思考の素地ができていると感じます。",
            name: "山本 先生",
            role: "放課後スクール講師",
        },
    ];

    return (
        <section id="testimonials" className="bg-white py-20 lg:py-28">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 md:text-4xl">
                    利用者の声
                </h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm"
                        >
                            <div className="mb-4 text-orange-400">
                                {[...Array(5)].map((_, starI) => (
                                    <span key={starI}>★</span>
                                ))}
                            </div>
                            <p className="mb-6 flex-1 text-slate-700 italic leading-relaxed">
                                "{t.text}"
                            </p>
                            <div className="mt-auto flex items-center gap-3">
                                <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200">
                                    <div className="h-full w-full bg-slate-300 flex items-center justify-center text-slate-500 text-xs">
                                        {t.name[0]}
                                    </div>
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900">{t.name}</div>
                                    <div className="text-xs text-slate-500">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// -----------------------------------------------------------------------------
// Component: Pricing Section
// -----------------------------------------------------------------------------
function PricingSection() {
    return (
        <section id="pricing" className="bg-slate-50 py-20 lg:py-28">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="mb-4 text-center text-3xl font-bold text-slate-900 md:text-4xl">
                    プラン・料金
                </h2>
                <p className="mb-12 text-center text-slate-600">
                    まずは無料体験から。用途に合わせて最適なプランをお選びください。
                </p>

                <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto items-center">
                    {/* Starter Plan */}
                    <PricingCard
                        title="スターター"
                        price="0"
                        desc="まずは個人で試してみたい方に"
                        features={[
                            "AI修理ガイド 月5回まで",
                            "基本ログ保存（画像3枚/件）",
                            "コミュニティ閲覧のみ",
                        ]}
                    />

                    {/* Community Plan (Featured) */}
                    <PricingCard
                        title="コミュニティ"
                        price="980"
                        desc="親子や小グループでの活動に"
                        features={[
                            "AI修理ガイド 無制限",
                            "成長レポート自動生成",
                            "パーツ出品・交換機能",
                        ]}
                        highlight
                    />

                    {/* School Plan */}
                    <PricingCard
                        title="スクール"
                        price="2,980"
                        desc="教室やサークル運営向け"
                        features={[
                            "複数ユーザー管理",
                            "カリキュラム作成補助",
                            "イベント運営機能",
                        ]}
                    />
                </div>
            </div>
        </section>
    );
}

function PricingCard({ title, price, desc, features, highlight = false }: {
    title: string;
    price: string;
    desc: string;
    features: string[];
    highlight?: boolean;
}) {
    return (
        <div
            className={`rounded-2xl p-8 transition-all ${highlight
                    ? "border-2 border-orange-500 bg-white shadow-xl relative scale-105 z-10"
                    : "border border-slate-200 bg-white shadow-sm hover:shadow-md"
                }`}
        >
            {highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                    おすすめ
                </div>
            )}
            <h3 className="mb-2 text-xl font-bold text-slate-900">{title}</h3>
            <p className="mb-4 text-sm text-slate-500">{desc}</p>
            <div className="mb-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-slate-900">
                    ¥{price}
                </span>
                <span className="ml-1 text-slate-500">/月</span>
            </div>
            <ul className="mb-8 space-y-3">
                {features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckIcon className="h-4 w-4 text-blue-500 shrink-0" />
                        {f}
                    </li>
                ))}
            </ul>
            <Link
                href="#contact"
                className={`block w-full text-center rounded-lg py-3 text-sm font-bold transition-colors ${highlight
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                    }`}
            >
                {highlight ? "今すぐ始める" : "選択する"}
            </Link>
        </div>
    );
}

// -----------------------------------------------------------------------------
// Component: Contact / Footer
// -----------------------------------------------------------------------------
function ContactSection() {
    return (
        <section id="contact" className="py-20 lg:py-28 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-xl rounded-2xl bg-white p-2">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">お問い合わせ・無料体験</h2>
                        <p className="text-slate-600">
                            サービスに関するご質問や、導入のご相談もお気軽にどうぞ。
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                                お名前
                            </label>
                            <input
                                type="text"
                                id="name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="山田 太郎"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                                メールアドレス
                            </label>
                            <input
                                type="email"
                                id="email"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="taro@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                                お問い合わせ内容
                            </label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="無料体験について..."
                            ></textarea>
                        </div>
                        <button
                            type="button"
                            className="w-full rounded-xl bg-slate-900 px-8 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-slate-800 hover:shadow-lg"
                        >
                            送信する
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-slate-900 py-12 text-slate-400">
            <div className="container mx-auto px-4 md:px-6 grid gap-8 md:grid-cols-4">
                <div className="col-span-1 md:col-span-2">
                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-800 text-white text-xs">RC</div>
                        <span className="text-lg font-bold text-white">RC MiniCity</span>
                    </div>
                    <p className="mb-4 text-sm max-w-xs">
                        ラジコンの修理・改造を通じて、子どもたちの探究心と地域の絆を育むプラットフォーム。
                    </p>
                    <div className="text-sm">
                        〒564-00xx <br />
                        大阪府吹田市豊津町 1-2-3 ミニシティビル 2F
                    </div>
                </div>
                <div>
                    <h4 className="mb-4 font-bold text-white">サービス</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#features" className="hover:text-white">機能一覧</Link></li>
                        <li><Link href="#testimonials" className="hover:text-white">導入事例</Link></li>
                        <li><Link href="#pricing" className="hover:text-white">料金プラン</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="mb-4 font-bold text-white">サポート</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#" className="hover:text-white">ヘルプセンター</Link></li>
                        <li><Link href="#" className="hover:text-white">利用規約</Link></li>
                        <li><Link href="#" className="hover:text-white">プライバシーポリシー</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto mt-12 border-t border-slate-800 px-4 pt-8 text-center text-xs">
                &copy; {new Date().getFullYear()} RC MiniCity. All rights reserved.
            </div>
        </footer>
    );
}

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------
function CheckIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
        >
            <path
                fillRule="evenodd"
                d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                clipRule="evenodd"
            />
        </svg>
    );
}
