import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    api.get("/Project")
      .then((response) => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Projeler yüklenemedi:", error);
        setLoading(false);
      });
  };

  const handleAddProject = async (e) => {
    e.preventDefault();

    if (newTitle.trim() === "") return;

    try {
      await api.post("/Project", {
        title: newTitle,
        description: newDescription,
      });
      setNewTitle("");
      setNewDescription("");
      fetchProjects(); // listeyi güncel API verisiyle tazele
    } catch (error) {
      console.error("Proje eklenemedi:", error);
    }
  };

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  return (
    <div>
      <h1 className="mb-4">Projeler</h1>

      <form className="card shadow p-3 mb-4" onSubmit={handleAddProject}>
        <div className="mb-2">
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Proje başlığı"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Proje açıklaması"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Proje Ekle
        </button>
      </form>

      <div className="row">
        {projects.map((project) => (
          <div className="col-md-4 mb-3" key={project.id}>
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text">{project.description}</p>
                <Link to={`/projects/${project.id}`} className="btn btn-primary btn-sm">
                  Detayları Gör
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;