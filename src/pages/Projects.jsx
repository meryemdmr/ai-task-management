import { useState } from "react";
import { Link } from "react-router-dom";
import mockProjects from "../data/mockProjects";

function Projects() {
  const [projects, setProjects] = useState(mockProjects);
  const [newProjectName, setNewProjectName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const handleAddProject = (e) => {
    e.preventDefault();

    if (newProjectName.trim() === "") return;

    const newProject = {
      id: Date.now(),
      name: newProjectName,
      status: "Planlama",
      taskCount: 0,
    };

    setProjects([...projects, newProject]);
    setNewProjectName("");
  };

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter((project) => project.id !== projectId));
  };

  const startEditing = (project) => {
    setEditingId(project.id);
    setEditingName(project.name);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingName("");
  };

  const saveEditing = (projectId) => {
    setProjects(
      projects.map((project) =>
        project.id === projectId
          ? { ...project, name: editingName }
          : project
      )
    );
    setEditingId(null);
    setEditingName("");
  };

  return (
    <div>
      <h1 className="mb-4">Projeler</h1>

      <form className="d-flex mb-4" onSubmit={handleAddProject}>
        <input
          type="text"
          className="form-control me-2"
          placeholder="Yeni proje adı"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ekle
        </button>
      </form>

      <div className="row">
        {projects.map((project) => (
          <div className="col-md-4 mb-3" key={project.id}>
            <div className="card shadow">
              <div className="card-body">
                {editingId === project.id ? (
                  <>
                    <input
                      type="text"
                      className="form-control mb-2"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                    />
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => saveEditing(project.id)}
                      >
                        Kaydet
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={cancelEditing}
                      >
                        Vazgeç
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h5 className="card-title">{project.name}</h5>
                    <p className="card-text">
                      Durum: <strong>{project.status}</strong>
                    </p>
                    <p className="card-text">Görev Sayısı: {project.taskCount}</p>
                    <div className="d-flex gap-2">
                      <Link to={`/projects/${project.id}`} className="btn btn-primary btn-sm">
                        Detayları Gör
                      </Link>
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => startEditing(project)}
                      >
                        Düzenle
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        Sil
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;