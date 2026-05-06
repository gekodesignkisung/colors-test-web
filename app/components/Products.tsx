const PRODUCTS = [
  {
    tag: "RESEARCH",
    name: "Moonlight",
    title: "논문 이해를 위한\nAI 도구",
    desc: "논문을 읽을 때 실시간 설명을 받고 대화하며 이해할 수 있는 AI 연구 도우미. 복잡한 개념도 쉽게 풀어드립니다.",
    features: ["실시간 논문 설명", "대화형 AI 지원", "수식·그림 자동 해석"],
    accent: "from-blue-500/15 to-indigo-500/10",
    badge: "bg-feedback-info-bg text-feedback-info-bold",
  },
  {
    tag: "PRODUCTIVITY",
    name: "Trace",
    title: "대화하듯 입력하는\n일정관리 앱",
    desc: "자연스러운 말로 일정을 적으면 AI가 세부 내용을 자동으로 정리하고, 맥락 기반 알림까지 보내줍니다.",
    features: ["자연어 입력", "자동 세부 작성", "맥락 기반 알림"],
    accent: "from-emerald-500/15 to-teal-500/10",
    badge: "bg-feedback-success-bg text-feedback-success-bold",
  },
  {
    tag: "AI AGENT",
    name: "Memory Agent",
    title: "초개인화\nAI 메모리 에이전트",
    desc: "나에 대한 기억을 관리하고 AI를 제어하세요. 내가 원하는 방식으로 학습하는 나만의 AI를 만날 수 있습니다.",
    features: ["기억 관리", "AI 제어 기능", "개인화 학습"],
    accent: "from-violet-500/15 to-fuchsia-500/10",
    badge: "bg-brand-accent text-brand-subtle",
  },
  {
    tag: "COMMERCE",
    name: "Corca Ads",
    title: "초개인화\n리테일 미디어 솔루션",
    desc: "AI 기반 고객 분석으로 개인화된 광고 경험을 제공합니다. 커머스의 전환율을 새로운 차원으로.",
    features: ["AI 고객 분석", "리테일 미디어", "실시간 최적화"],
    accent: "from-orange-500/15 to-amber-500/10",
    badge: "bg-feedback-warning-bg text-feedback-warning-bold",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-16 md:py-32 bg-surface-page">
      <div className="max-w-container mx-auto px-4 md:px-6">
        <div className="mb-10 md:mb-16 max-w-2xl">
          <div className="inline-flex items-center px-3 py-1 bg-surface-subtle rounded-full mb-4">
            <span className="text-xs font-semibold text-text-tertiary">
              PRODUCTS
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight mb-3 md:mb-4">
            일상과 일의 경계를
            <br />
            AI로 다시 그립니다
          </h2>
          <p className="text-base md:text-lg text-text-secondary">
            연구, 생산성, 개인화된 경험까지. 코르카가 만드는 네 가지 제품.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="group relative p-6 md:p-10 bg-surface-card border border-border-subtle rounded-2xl md:rounded-3xl hover:border-border-default md:hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative">
                <div className="flex items-center justify-between mb-5 md:mb-6">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider ${p.badge}`}
                  >
                    {p.tag}
                  </span>
                  <span className="text-sm font-bold text-text-tertiary">
                    {p.name}
                  </span>
                </div>

                <h3 className="text-[26px] md:text-4xl font-extrabold text-text-primary tracking-tight leading-[1.15] whitespace-pre-line mb-4 md:mb-5">
                  {p.title}
                </h3>

                <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6 md:mb-8">
                  {p.desc}
                </p>

                <ul className="space-y-2 mb-6 md:mb-8">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-text-secondary"
                    >
                      <svg
                        className="w-4 h-4 text-brand-solid flex-shrink-0"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-text-link hover:text-text-link-hover"
                >
                  자세히 보기
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
