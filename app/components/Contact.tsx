"use client";

import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [focused, setFocused] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const emailError = email.length > 0 && !email.includes("@");

  return (
    <section className="py-16 md:py-32 bg-surface-page">
      <div className="max-w-container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-12 items-start">
          <div>
            <div className="inline-flex items-center px-3 py-1 bg-surface-subtle rounded-full mb-4">
              <span className="text-xs font-semibold text-text-tertiary">
                CONTACT
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary leading-tight mb-3 md:mb-4">
              함께 만들어갈
              <br />
              이야기를 들려주세요
            </h2>
            <p className="text-base md:text-lg text-text-secondary mb-6 md:mb-8">
              제품 문의, 협업 제안, 채용 문의까지. 코르카 팀이 직접 답변드려요.
            </p>

            <div className="space-y-3">
              <div
                className="flex items-center gap-3 p-4 rounded-2xl border transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--surface-card)",
                  borderColor: "var(--border-subtle)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "var(--surface-item-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--surface-card)";
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "var(--brand-accent-bg)" }}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 20 20"
                    fill="var(--brand-subtle-text)"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-text-tertiary mb-0.5">
                    이메일
                  </div>
                  <div className="text-sm font-semibold text-text-primary">
                    contact@corca.ai
                  </div>
                </div>
              </div>

              <div
                className="flex items-center gap-3 p-4 rounded-2xl border"
                style={{
                  backgroundColor: "var(--surface-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "var(--action-tertiary-bg)" }}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 20 20"
                    fill="var(--action-primary-bg)"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-text-tertiary mb-0.5">전화</div>
                  <div className="text-sm font-semibold text-text-primary">
                    02-6925-6978
                  </div>
                </div>
              </div>

              <div
                className="flex items-start gap-3 p-4 rounded-2xl border"
                style={{
                  backgroundColor: "var(--surface-card)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--feedback-warning-bg)" }}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 20 20"
                    fill="var(--feedback-warning-bold)"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-text-tertiary mb-0.5">주소</div>
                  <div className="text-sm font-semibold text-text-primary leading-relaxed">
                    서울특별시 강남구
                    <br />
                    테헤란로77길 11-8, 6층
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-5 md:p-8 rounded-2xl md:rounded-3xl border"
            style={{
              backgroundColor: "var(--surface-card)",
              borderColor: "var(--border-subtle)",
              boxShadow: "0 20px 60px -20px rgba(0,0,0,0.1)",
            }}
          >
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setShowModal(true);
              }}
            >
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  이메일
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className="w-full px-4 py-3 rounded-xl text-sm transition-colors outline-none"
                  style={{
                    backgroundColor:
                      focused === "email"
                        ? "var(--input-bg-focus)"
                        : "var(--input-bg)",
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: emailError
                      ? "var(--input-border-error)"
                      : focused === "email"
                      ? "var(--input-border-focus)"
                      : "var(--input-border)",
                    color: "var(--input-text)",
                  }}
                />
                {emailError && (
                  <p
                    className="mt-1.5 text-xs"
                    style={{ color: "var(--feedback-error-bold)" }}
                  >
                    올바른 이메일 형식이 아닙니다
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  문의 유형
                </label>
                <div className="flex flex-wrap gap-2">
                  {["제품 문의", "협업 제안", "채용", "기타"].map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-ring"
                      style={
                        i === 0
                          ? {
                              backgroundColor: "var(--surface-item-selected)",
                              color: "var(--surface-item-text-selected)",
                            }
                          : {
                              backgroundColor: "var(--action-secondary-bg)",
                              color: "var(--action-secondary-text)",
                            }
                      }
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  내용
                </label>
                <textarea
                  rows={5}
                  placeholder="어떤 것이든 편하게 말씀해 주세요"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className="w-full px-4 py-3 rounded-xl text-sm transition-colors outline-none resize-none"
                  style={{
                    backgroundColor:
                      focused === "message"
                        ? "var(--input-bg-focus)"
                        : "var(--input-bg)",
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor:
                      focused === "message"
                        ? "var(--input-border-focus)"
                        : "var(--input-border)",
                    color: "var(--input-text)",
                  }}
                />
                <p
                  className="mt-1.5 text-xs"
                  style={{ color: "var(--input-text-placeholder)" }}
                >
                  {message.length} / 1,000
                </p>
              </div>

              <div
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{ backgroundColor: "var(--feedback-info-bg)" }}
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  viewBox="0 0 20 20"
                  fill="var(--feedback-info-bold)"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <p
                  className="text-xs"
                  style={{ color: "var(--feedback-info-text)" }}
                >
                  문의 내용은 영업일 기준 2일 이내에 답변드립니다.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={emailError || !email || !message}
                  className="flex-1 px-6 py-3.5 rounded-xl font-semibold transition-colors focus-ring"
                  style={{
                    backgroundColor:
                      emailError || !email || !message
                        ? "var(--action-primary-bg-disabled)"
                        : "var(--action-primary-bg)",
                    color:
                      emailError || !email || !message
                        ? "var(--action-primary-text-disabled)"
                        : "#ffffff",
                    cursor:
                      emailError || !email || !message
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  문의 보내기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("");
                    setMessage("");
                  }}
                  className="px-6 py-3.5 rounded-xl font-semibold transition-colors focus-ring"
                  style={{
                    backgroundColor: "transparent",
                    color: "var(--action-ghost-text)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "var(--action-ghost-bg-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  초기화
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "var(--surface-backdrop)" }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-md p-6 rounded-3xl"
            style={{
              backgroundColor: "var(--surface-overlay)",
              boxShadow: "0 30px 60px -20px rgba(0,0,0,0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "var(--feedback-success-bg)" }}
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 20 20"
                fill="var(--feedback-success-bold)"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">
              문의가 접수되었어요
            </h3>
            <p className="text-sm text-text-secondary mb-6 leading-relaxed">
              코르카 팀이 영업일 기준 2일 이내에 답변드릴게요. 감사합니다.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  backgroundColor: "var(--action-primary-bg)",
                  color: "#ffffff",
                }}
              >
                확인
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  backgroundColor: "var(--action-destructive-bg)",
                  color: "var(--action-destructive-text)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "var(--action-destructive-bg-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "var(--action-destructive-bg)";
                }}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
