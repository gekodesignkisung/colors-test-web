export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-subtle">
      <div className="max-w-container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10 md:mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-solid to-action-primary-pressed flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-lg text-text-primary">Corca</span>
            </div>
            <p className="text-sm text-text-tertiary leading-relaxed max-w-sm">
              AI 기술로 새로운 가능성을 열고
              <br />
              세상의 변화를 이끌어 갑니다.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-text-primary mb-3">제품</h4>
            <ul className="space-y-2 text-sm text-text-tertiary">
              <li><a href="#" className="hover:text-text-primary">Moonlight</a></li>
              <li><a href="#" className="hover:text-text-primary">Trace</a></li>
              <li><a href="#" className="hover:text-text-primary">Memory Agent</a></li>
              <li><a href="#" className="hover:text-text-primary">Corca Ads</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-text-primary mb-3">회사</h4>
            <ul className="space-y-2 text-sm text-text-tertiary">
              <li><a href="#" className="hover:text-text-primary">비전과 미션</a></li>
              <li><a href="#" className="hover:text-text-primary">이렇게 일해요</a></li>
              <li><a href="#" className="hover:text-text-primary">뉴스</a></li>
              <li><a href="#" className="hover:text-text-primary">채용</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-text-primary mb-3">문의</h4>
            <ul className="space-y-2 text-sm text-text-tertiary">
              <li>contact@corca.ai</li>
              <li>02-6925-6978</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between gap-4 text-sm text-text-tertiary">
          <div>
            <p className="mb-1">주식회사 코르카</p>
            <p>서울특별시 강남구 테헤란로77길 11-8, 6층</p>
          </div>
          <p>© 2026 Corca, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
