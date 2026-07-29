import { useParams, Link } from "react-router-dom";
import mockProjects from "../data/mockProjects";

function ProjectDetail() {
  const { id } = useParams();

  const project = mockProjects.find((p) => p.id === Number(id));

  if (!project) {
    return <h2>Proje bulunamadı.</h2>;
  }

  return (
    <div>
      <h1 className="mb-4">{project.name}</h1>
      <p>Durum: <strong>{project.status}</strong></p>
      <p>Görev Sayısı: {project.taskCount}</p>
      <Link to="/projects" className="btn btn-secondary mt-3">
        ← Projelere Dön
      </Link>
    </div>
  );
}

export default ProjectDetail;