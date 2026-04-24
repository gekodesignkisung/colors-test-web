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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-surface-page/80 backdrop-blur-md border-b border-border-subtle"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-container mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-solid to-action-primary-pressed flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span
            className={`font-bold text-lg tracking-tight transition-colors ${
              scrolled ? "text-text-primary" : "text-white"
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

        <div className="flex items-center gap-2">
          <a
            href="#"
            className={`hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold rounded-xl transition-colors ${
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
      </nav>
    </header>
  );
}
