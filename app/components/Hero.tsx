const LOGOS = [
  "Samsung",
  "LG CNS",
  "Hyundai",
  "Naver",
  "Kakao",
  "SK Telecom",
  "Coupang",
  "Toss",
];

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      <div
        className="orb-1 absolute -top-16 -left-20 w-[280px] h-[280px] md:w-[520px] md:h-[520px] md:-top-24 md:-left-32 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(49,130,246,0.45), transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="orb-2 absolute top-32 -right-20 w-[320px] h-[320px] md:w-[600px] md:h-[600px] md:top-40 md:right-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,0,107,0.7), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(132,206,255,0.4), transparent)",
        }}
      />

      <div className="max-w-container mx-auto px-4 md:px-6 relative">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 fade-up border hero-badge-shimmer"
          style={{ borderColor: "rgba(132,206,255,0.25)" }}
        >
          <span className="relative flex w-2 h-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ backgroundColor: "#84ceff" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: "#84ceff" }}
            />
          </span>
          <span className="text-xs font-semibold" style={{ color: "#cbdcf7" }}>
            2024 중기부 아기유니콘 선정
          </span>
          <svg
            className="w-3 h-3"
            viewBox="0 0 20 20"
            fill="none"
            style={{ color: "#cbdcf7" }}
          >
            <path
              d="M7 5l5 5-5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1
          className="text-[34px] md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] md:leading-[1.05] mb-5 fade-up"
          style={{ animationDelay: "0.1s", color: "#ffffff" }}
        >
          코르카는 <span className="hero-text-gradient">AI 기술</span>로
          <br className="hidden md:inline" />
          {" "}세상을 바꾸고 있습니다
        </h1>

        <p
          className="text-base md:text-lg leading-relaxed max-w-2xl mb-8 fade-up"
          style={{ animationDelay: "0.2s", color: "rgba(237,239,239,0.72)" }}
        >
          AI 기술로 새로운 가능성을 열고
          <br className="md:hidden" /> 세상의 변화를 이끌어 갑니다.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-3 fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#products"
            className="group relative inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 md:py-4 font-semibold rounded-xl transition-all overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #3485f9 0%, #176cde 100%)",
              color: "#ffffff",
              boxShadow:
                "0 10px 30px -10px rgba(49,130,246,0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
          >
            <span className="relative z-10">제품 둘러보기</span>
            <svg
              className="w-4 h-4 ml-2 relative z-10 transition-transform group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  "linear-gradient(135deg, #4595ff 0%, #3485f9 100%)",
              }}
            />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 md:py-4 font-semibold rounded-xl transition-all border backdrop-blur-sm"
            style={{
              color: "#edefef",
              borderColor: "rgba(255,255,255,0.15)",
              backgroundColor: "rgba(255,255,255,0.04)",
            }}
          >
            채용 공고 보기
            <svg
              className="w-4 h-4 ml-2 opacity-60"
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

        <div
          className="mt-12 md:mt-14 grid grid-cols-3 gap-3 md:gap-12 max-w-2xl fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            {
              metric: "7",
              suffix: "th",
              label: "RecSys Challenge 2023\n세계 7위",
            },
            { metric: "4", suffix: "", label: "혁신적인\nAI 제품 라인업" },
            { metric: "#1", suffix: "", label: "국내 기업 중\n1위" },
          ].map((s) => (
            <div
              key={s.label}
              className="relative pl-3 md:pl-5"
              style={{
                borderLeft: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="absolute left-0 top-0 w-px h-7 md:h-8"
                style={{
                  background:
                    "linear-gradient(180deg, #84ceff, transparent)",
                }}
              />
              <div
                className="text-xl sm:text-2xl md:text-4xl font-extrabold mb-1.5 md:mb-2 tracking-tight"
                style={{ color: "#ffffff" }}
              >
                {s.metric}
                {s.suffix && (
                  <span style={{ color: "#84ceff" }}>{s.suffix}</span>
                )}
              </div>
              <div
                className="text-[11px] md:text-sm leading-snug md:leading-relaxed whitespace-pre-line"
                style={{ color: "rgba(237,239,239,0.55)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="relative mt-12 md:mt-16 py-4 md:py-5 overflow-hidden"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex ticker-track whitespace-nowrap gap-10 md:gap-16">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={i}
              className="text-base md:text-2xl font-bold tracking-tight shrink-0"
              style={{ color: "rgba(237,239,239,0.35)" }}
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
