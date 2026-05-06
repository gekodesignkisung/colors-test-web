"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  {
    label: "제품 소개",
    items: [
      { name: "Moonlight", desc: "논문 이해를 위한 AI 도구" },
      { name: "Trace", desc: "대화하듯 입력하는 일정관리" },
      { name: "Memory Agent", desc: "초개인화 AI 메모리" },
      { name: "Corca Ads", desc: "리테일 미디어 솔루션" },
    ],
  },
  {
    label: "회사 소개",
    items: [
      { name: "비전과 미션", desc: "우리가 나아가는 방향" },
      { name: "이렇게 일해요", desc: "코르카의 일하는 방식" },
      { name: "뉴스 기사", desc: "언론에 소개된 코르카" },
      { name: "코르카 사람들", desc: "우리의 동료들" },
    ],
  },
  { label: "채용", items: null },
  { label: "블로그", items: null },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navTransparent = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        mobileOpen
          ? "bg-surface-page border-b border-border-subtle"
          : navTransparent
          ? "bg-transparent"
          : "bg-surface-page/80 backdrop-blur-md border-b border-border-subtle"
      }`}
    >
      <nav className="max-w-container mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 relative z-10">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--brand-solid-bg), var(--action-primary-bg-pressed))",
            }}
          >
            <span className="text-white font-bold text-xs md:text-sm">C</span>
          </div>
          <span
            className={`font-bold text-base md:text-lg tracking-tight transition-colors ${
              navTransparent ? "text-white" : "text-text-primary"
            }`}
          >
            Corca
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpen(item.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  scrolled
                    ? "text-text-secondary hover:text-text-primary hover:bg-surface-card-hover"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
              {item.items && open === item.label && (
                <div className="absolute top-full left-0 pt-2 min-w-[280px]">
                  <div className="bg-surface-overlay border border-border-subtle rounded-2xl p-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.12)]">
                    {item.items.map((sub) => (
                      <a
                        key={sub.name}
                        href="#"
                        className="block px-4 py-3 rounded-xl hover:bg-surface-card-hover transition-colors"
                      >
                        <div className="text-sm font-semibold text-text-primary">
                          {sub.name}
                        </div>
                        <div className="text-xs text-text-tertiary mt-0.5">
                          {sub.desc}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="#"
            className={`inline-flex items-center px-4 py-2 text-sm font-semibold rounded-xl transition-colors ${
              scrolled
                ? "text-text-primary bg-action-secondary hover:bg-action-secondary-hover"
                : "text-white bg-white/10 hover:bg-white/15 backdrop-blur-sm"
            }`}
          >
            문의하기
          </a>
          <a
            href="#"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-action-primary hover:bg-action-primary-hover rounded-xl transition-colors"
          >
            채용 보기
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileOpen}
          onClick={() => {
            setMobileOpen((v) => !v);
            setMobileSubOpen(null);
          }}
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors relative z-10 ${
            navTransparent
              ? "text-white hover:bg-white/10"
              : "text-text-primary hover:bg-surface-card-hover"
          }`}
        >
          {mobileOpen ? (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-14 bottom-0 bg-surface-page overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                {item.items ? (
                  <>
                    <button
                      onClick={() =>
                        setMobileSubOpen(
                          mobileSubOpen === item.label ? null : item.label,
                        )
                      }
                      className="w-full flex items-center justify-between px-4 py-3.5 text-base font-semibold text-text-primary rounded-xl hover:bg-surface-card-hover transition-colors"
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          mobileSubOpen === item.label ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    {mobileSubOpen === item.label && (
                      <div className="ml-2 mt-1 mb-2 space-y-1 border-l-2 border-border-subtle pl-3">
                        {item.items.map((sub) => (
                          <a
                            key={sub.name}
                            href="#"
                            onClick={() => setMobileOpen(false)}
                            className="block px-4 py-3 rounded-xl hover:bg-surface-card-hover"
                          >
                            <div className="text-sm font-semibold text-text-primary">
                              {sub.name}
                            </div>
                            <div className="text-xs text-text-tertiary mt-0.5">
                              {sub.desc}
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href="#"
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3.5 text-base font-semibold text-text-primary rounded-xl hover:bg-surface-card-hover transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="px-4 py-4 border-t border-border-subtle space-y-2">
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 text-sm font-semibold text-text-primary bg-action-secondary hover:bg-action-secondary-hover rounded-xl"
            >
              문의하기
            </a>
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-action-primary hover:bg-action-primary-hover rounded-xl"
            >
              채용 보기
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
