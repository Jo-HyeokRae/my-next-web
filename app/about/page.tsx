export default function AboutPage() {
  return (
    <div className="py-16 max-w-3xl mx-auto px-4">
      {/* 프로필 섹션: 첫인상이 결정되는 곳입니다 */}
      <section className="text-center mb-16">
        <div className="w-32 h-32 bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-full mx-auto mb-6 flex items-center justify-center text-white font-bold text-3xl shadow-lg">
          {/* 실제 본인의 사진이나 미모지를 넣으면 더 좋습니다! */}
          ME
        </div>
        <h2 className="text-4xl font-bold mb-4 text-gray-800">안녕하세요, jxlove 입니다</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          어제보다 더 나은 오늘의 코드를 고민하며, <br />
          복잡한 문제를 단순하고 명확하게 해결하는 과정에서 큰 보람을 느낍니다.
        </p>
      </section>

      {/* 기술 스택 섹션: 4부에서 배운 스타일을 응용해봐요 */}
      <section className="mb-16">
        <h3 className="text-2xl font-bold mb-6 border-l-4 border-blue-500 pl-4 text-gray-800">My Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'AWS'].map(tech => (
            <span
              key={tech}
              className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold border border-blue-100"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 가치관 섹션: 입문 개발자의 열정을 보여주는 공간 */}
      <section className="bg-gray-50 p-10 rounded-3xl border border-gray-100">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">저는 이런 개발자가 되고 싶어요</h3>
        <ul className="space-y-5 text-gray-700">
          <li className="flex gap-3">
            <span className="text-blue-500 font-bold">●</span>
            동료들이 신뢰하고 협업하고 싶어 하는 개발자
          </li>
          <li className="flex gap-3">
            <span className="text-blue-500 font-bold">●</span>
            기술의 원리를 깊이 있게 탐구하고 공유하는 개발자
          </li>
          <li className="flex gap-3">
            <span className="text-blue-500 font-bold">●</span>
            사용자의 불편함을 예민하게 포착해 개선하는 개발자
          </li>
        </ul>
      </section>
    </div>
  );
}
