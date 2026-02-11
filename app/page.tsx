export default function Home() {
  return (
    <section className="py-20 px-4 text-center">
      {/* 메인 타이틀: 그라데이션으로 포인트를 줬어요 */}
      <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-400 bg-clip-text text-transparent">
        함께 공부하며 성장하는 <br /> 개발자 블로그에 오신 것을 환영합니다
      </h2>

      {/* 서브 문구: 읽기 편한 회색 톤으로 설정 */}
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
        Next.js와 Tailwind CSS를 활용해 나만의 멋진 웹사이트를 만드는 여정을 기록합니다. 주니어 개발자들의 고민을 함께
        나누고 싶어요.
      </p>

      {/* 버튼 컴포넌트: 마우스 올렸을 때(hover) 효과는 필수! */}
      <div className="flex justify-center gap-4">
        <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
          시작하기
        </button>
        <button className="px-8 py-3 border border-gray-300 rounded-full font-bold hover:bg-gray-50 transition-all">
          더 알아보기
        </button>
      </div>
    </section>
  );
}
