import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import mockProjects from "../data/mockProjects";

function ProjectDetail() {
  const { id } = useParams();
  const project = mockProjects.find((p) => p.id === Number(id));

  const [files, setFiles] = useState([]);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    const newFile = {
      id: Date.now(),
      name: selectedFile.name,
      size: (selectedFile.size / 1024).toFixed(1),
    };

    setFiles([...files, newFile]);
    e.target.value = "";
  };

  const handleDeleteFile = (fileId) => {
    setFiles(files.filter((file) => file.id !== fileId));
  };

  if (!project) {
    return <h2>Proje bulunamadı.</h2>;
  }

  return (
    <div>
      <h1 className="mb-4">{project.name}</h1>
      <p>Durum: <strong>{project.status}</strong></p>
      <p>Görev Sayısı: {project.taskCount}</p>

      <div className="card shadow p-3 mt-4">
        <h5 className="mb-3">Proje Dosyaları</h5>

        <input
          type="file"
          className="form-control mb-3"
          onChange={handleFileSelect}
        />

        {files.length === 0 ? (
          <p className="text-muted">Henüz dosya yüklenmedi.</p>
        ) : (
          <ul className="list-group">
            {files.map((file) => (
              <li
                className="list-group-item d-flex justify-content-between align-items-center"
                key={file.id}
              >
                <span>{file.name} <small className="text-muted">({file.size} KB)</small></span>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDeleteFile(file.id)}
                >
                  Sil
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to="/projects" className="btn btn-secondary mt-3">
        ← Projelere Dön
      </Link>
    </div>
  );
}

export default ProjectDetail;