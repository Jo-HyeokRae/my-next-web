// 1. 데이터의 생김새를 정의합니다.
interface Project {
  id: number;
  title: string;
  body: string;
}

async function getProjects(): Promise<Project[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');

  if (!res.ok) {
    throw new Error('데이터를 불러오지 못했습니다.');
  }

  // 가져온 데이터가 Project 배열 형태임을 알려줍니다.
  return res.json();
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold mb-8 text-blue-600">My Projects</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* 이제 project는 'any'가 아니라 'Project' 타입입니다! */}
        {projects.map((project: Project) => (
          <div key={project.id} className="p-6 border rounded-2xl bg-white">
            <h3 className="text-xl font-bold mb-2 capitalize">{project.title.slice(0, 20)}</h3>
            <p className="text-gray-500 text-sm">{project.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
