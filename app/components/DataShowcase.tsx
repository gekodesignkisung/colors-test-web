"use client";

const BARS = [
  { label: "추천 정확도", value: 94, color: "var(--dataviz-1)" },
  { label: "응답 속도", value: 88, color: "var(--dataviz-2)" },
  { label: "전환율 개선", value: 76, color: "var(--dataviz-3)" },
  { label: "고객 만족도", value: 82, color: "var(--dataviz-4)" },
  { label: "ROI", value: 91, color: "var(--dataviz-5)" },
  { label: "MAU 성장", value: 67, color: "var(--dataviz-6)" },
];

const NAV_ITEMS = [
  { label: "대시보드", count: null, active: true },
  { label: "실험", count: 3, active: false },
  { label: "모델", count: 12, active: false },
  { label: "데이터셋", count: null, active: false },
  { label: "설정", count: null, active: false },
];

export default function DataShowcase() {
  return (
    <section
      className="py-16 md:py-32"
      style={{ backgroundColor: "var(--surface-subtle)" }}
    >
      <div className="max-w-container mx-auto px-4 md:px-6">
        <div className="mb-14 max-w-2xl">
          <div
            className="inline-flex items-center px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: "var(--surface-card)" }}
          >
            <span className="text-xs font-semibold text-text-tertiary">
              DASHBOARD
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight mb-3 md:mb-4">
            숫자가 말해주는 변화
          </h2>
          <p className="text-base md:text-lg text-text-secondary">
            코르카의 AI가 만든 실제 성과를 한 눈에 살펴보세요.
          </p>
        </div>

        <div
          className="rounded-3xl border overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)]"
          style={{
            backgroundColor: "var(--surface-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="grid md:grid-cols-[240px_1fr]">
            <aside
              className="p-3 md:p-4 border-b md:border-b-0 md:border-r"
              style={{
                backgroundColor: "var(--nav-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 mb-3 md:mb-4">
                <div
                  className="w-6 h-6 md:w-7 md:h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--brand-solid-bg), var(--action-primary-bg-pressed))",
                  }}
                >
                  <span className="text-white font-bold text-[10px] md:text-xs">C</span>
                </div>
                <span className="font-bold text-xs md:text-sm text-text-primary">
                  Corca OS
                </span>
              </div>

              <ul className="flex md:block gap-1 md:gap-0 md:space-y-1 overflow-x-auto -mx-3 md:mx-0 px-3 md:px-0 pb-1 md:pb-0 scrollbar-hide">
                {NAV_ITEMS.map((n) => (
                  <li key={n.label} className="shrink-0 md:shrink">
                    <button
                      className="md:w-full inline-flex md:flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors focus-ring whitespace-nowrap"
                      style={
                        n.active
                          ? {
                              backgroundColor: "var(--nav-item-bg-active)",
                              color: "var(--nav-item-text-active)",
                            }
                          : {
                              color: "var(--nav-item-text)",
                              backgroundColor: "transparent",
                            }
                      }
                      onMouseEnter={(e) => {
                        if (!n.active)
                          e.currentTarget.style.backgroundColor =
                            "var(--nav-item-bg-hover)";
                      }}
                      onMouseLeave={(e) => {
                        if (!n.active)
                          e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <span>{n.label}</span>
                      {n.count !== null && (
                        <span
                          className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: "var(--feedback-info-bold)",
                            color: "#ffffff",
                          }}
                        >
                          {n.count}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              <div
                className="hidden md:block mt-6 pt-4 border-t"
                style={{ borderColor: "var(--nav-border)" }}
              >
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-lg"
                  style={{ backgroundColor: "var(--surface-item-selected)" }}
                >
                  <div
                    className="w-7 h-7 rounded-full"
                    style={{
                      backgroundColor: "var(--brand-solid-bg)",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-xs font-semibold truncate"
                      style={{ color: "var(--surface-item-text-selected)" }}
                    >
                      kisung@corca.ai
                    </div>
                    <div
                      className="text-[10px]"
                      style={{ color: "var(--surface-item-text-selected)", opacity: 0.7 }}
                    >
                      Admin
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="p-5 md:p-8">
              <div className="flex items-center justify-between mb-5 md:mb-6">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-text-primary">
                    KPI Overview
                  </h3>
                  <p className="text-xs text-text-tertiary mt-0.5">
                    최근 30일 기준 · 실시간 업데이트
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--feedback-success-bg)",
                      color: "var(--feedback-success-text)",
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: "var(--feedback-success-bold)" }}
                    />
                    Live
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {BARS.map((b, i) => (
                  <div key={b.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-sm"
                          style={{ backgroundColor: b.color }}
                        />
                        <span className="text-sm font-medium text-text-secondary">
                          {b.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-text-primary tabular-nums">
                        {b.value}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ backgroundColor: "var(--surface-skeleton)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${b.value}%`,
                          backgroundColor: b.color,
                          animationDelay: `${i * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-8 pt-6 border-t grid grid-cols-3 gap-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div>
                  <div className="text-xs text-text-tertiary mb-1">요청</div>
                  <div className="h-4 w-20 rounded skeleton" />
                </div>
                <div>
                  <div className="text-xs text-text-tertiary mb-1">응답</div>
                  <div className="h-4 w-16 rounded skeleton" />
                </div>
                <div>
                  <div className="text-xs text-text-tertiary mb-1">Uptime</div>
                  <div className="h-4 w-14 rounded skeleton" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
