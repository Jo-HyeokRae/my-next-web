import Link from 'next/link'; // Link 컴포넌트를 불러옵니다.
import './globals.css';

export const metadata = {
  title: '나만의 Next.js 웹사이트',
  description: '성장하는 개발자의 기록',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="flex flex-col min-h-screen">
        {/* 공통 헤더 섹션 */}
        <header className="p-4 bg-white border-b sticky top-0 z-50">
          <nav className="max-w-5xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              MyDevBlog
            </Link>
            <ul className="flex gap-4 text-sm font-medium text-gray-600">
              {/* href 속성에 폴더 이름을 넣어 페이지를 연결합니다 */}
              <li>
                <Link href="/" className="hover:text-blue-500">
                  홈
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-500">
                  소개
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-blue-500">
                  프로젝트
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* 페이지별 본문 내용 */}
        <main className="flex-grow max-w-5xl mx-auto w-full p-4">{children}</main>

        {/* 공통 푸터 섹션 */}
        <footer className="p-8 bg-gray-50 border-t mt-10">
          <div className="max-w-5xl mx-auto text-center text-gray-500 text-sm">
            © 2026 MyDevBlog. 함께 성장하는 개발자들을 위하여.
          </div>
        </footer>
      </body>
    </html>
  );
}
