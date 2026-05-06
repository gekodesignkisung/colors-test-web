const NEWS = [
  {
    date: "2024.12",
    tag: "AWARD",
    title: "중소벤처기업부 주관 '2024 아기유니콘' 선정",
    desc: "혁신성과 성장 가능성을 인정받아 국가 대표 유망 스타트업으로 선정되었습니다.",
  },
  {
    date: "2023.09",
    tag: "RESEARCH",
    title: "ACM RecSys Challenge 2023 세계 7위 달성",
    desc: "세계적인 추천 시스템 대회에서 세계 7위, 국내 기업 중 1위를 기록했습니다.",
  },
  {
    date: "2024.08",
    tag: "LAUNCH",
    title: "Moonlight 정식 런칭",
    desc: "연구자를 위한 AI 논문 이해 도구 Moonlight를 정식으로 공개했습니다.",
  },
];

const VALUES = [
  {
    title: "빠르게 실험하고,\n깊이 있게 판단합니다",
    desc: "AI는 매주 달라집니다. 우리는 속도와 사고의 깊이를 동시에 유지합니다.",
  },
  {
    title: "기술이 아닌,\n사람의 문제를 풉니다",
    desc: "기술은 수단입니다. 우리는 사람의 일상과 일을 더 나아지게 만듭니다.",
  },
  {
    title: "정답이 없는 길을\n함께 만듭니다",
    desc: "레퍼런스가 없는 시장에서, 우리는 스스로 기준을 세워갑니다.",
  },
];

export default function Achievements() {
  return (
    <>
      <section className="py-16 md:py-32 bg-surface-subtle">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <div className="mb-10 md:mb-16 max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 bg-surface-card rounded-full mb-4">
              <span className="text-xs font-semibold text-text-tertiary">
                CULTURE
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight mb-3 md:mb-4">
              이렇게 일해요
            </h2>
            <p className="text-base md:text-lg text-text-secondary">
              코르카 사람들이 함께 지키는 세 가지 원칙.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="p-6 md:p-8 bg-surface-card border border-border-subtle rounded-2xl md:rounded-3xl"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-accent flex items-center justify-center mb-5 md:mb-6">
                  <span className="text-brand-subtle font-bold">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg md:text-2xl font-bold text-text-primary leading-tight whitespace-pre-line mb-2 md:mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-surface-page">
        <div className="max-w-container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div>
              <div className="inline-flex items-center px-3 py-1 bg-surface-subtle rounded-full mb-4">
                <span className="text-xs font-semibold text-text-tertiary">
                  NEWS
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
                뉴스 & 성과
              </h2>
            </div>
            <a
              href="#"
              className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-text-link hover:text-text-link-hover"
            >
              전체 보기
              <svg
                className="w-4 h-4"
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

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {NEWS.map((n) => (
              <article
                key={n.title}
                className="group p-6 md:p-8 bg-surface-card border border-border-subtle rounded-2xl md:rounded-3xl hover:border-border-default md:hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold text-brand-subtle">
                    {n.tag}
                  </span>
                  <span className="text-xs text-text-tertiary">·</span>
                  <span className="text-xs text-text-tertiary">{n.date}</span>
                </div>
                <h3 className="text-lg font-bold text-text-primary leading-snug mb-3 group-hover:text-text-link transition-colors">
                  {n.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {n.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface-inverse">
        <div className="max-w-container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-6xl font-extrabold tracking-tight leading-[1.15] md:leading-[1.1] mb-5 md:mb-6" style={{ color: "var(--text-inverse)" }}>
            우리와 함께
            <br />
            세상을 바꿔갈 사람을 찾습니다
          </h2>
          <p className="text-base md:text-lg mb-8 md:mb-10 max-w-xl mx-auto" style={{ color: "var(--text-inverse)", opacity: 0.75 }}>
            코르카가 앞으로 만들어갈 변화의 주인공이 되어주세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-solid hover:bg-brand-solid-hover text-white font-semibold rounded-xl transition-colors"
            >
              채용 공고 보기
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3.5 font-semibold rounded-xl transition-colors border"
              style={{
                color: "var(--text-inverse)",
                borderColor: "var(--border-inverse)",
              }}
            >
              코르카 사람들 만나보기
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
