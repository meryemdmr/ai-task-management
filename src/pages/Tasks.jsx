import { useState, useEffect } from "react";
import api from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newProjectId, setNewProjectId] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const projectsRes = await api.get("/Project");
      setProjects(projectsRes.data);

      if (projectsRes.data.length > 0) {
        setNewProjectId(projectsRes.data[0].id);
      }

      const taskLists = await Promise.all(
        projectsRes.data.map((p) => api.get(`/Task/${p.id}`))
      );
      const allTasks = taskLists.flatMap((res) => res.data);
      setTasks(allTasks);
    } catch (error) {
      console.error("Veriler yüklenemedi:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (newTitle.trim() === "") return;

    try {
      await api.post("/Task", {
        title: newTitle,
        description: newDescription,
        projectId: Number(newProjectId),
      });
      setNewTitle("");
      setNewDescription("");
      fetchAll();
    } catch (error) {
      console.error("Görev eklenemedi:", error);
    }
  };

  const handleSummarize = async () => {
    if (newDescription.trim() === "") return;

    setIsSummarizing(true);
    try {
      const response = await api.post("/AI/summarize", { text: newDescription });
      setNewDescription(response.data);
    } catch (error) {
      console.error("Özetleme başarısız:", error);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      await api.put(`/Task/${task.id}?isCompleted=${!task.isCompleted}`);
      fetchAll();
    } catch (error) {
      console.error("Görev güncellenemedi:", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/Task/${taskId}`);
      fetchAll();
    } catch (error) {
      console.error("Görev silinemedi:", error);
    }
  };

  const getProjectName = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    return project ? project.title : "Bilinmeyen Proje";
  };

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  return (
    <div>
      <h1 className="mb-4">Görevler</h1>

      <form className="card shadow p-3 mb-4" onSubmit={handleAddTask}>
        <div className="row g-2 mb-2">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Yeni görev başlığı"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={newProjectId}
              onChange={(e) => setNewProjectId(e.target.value)}
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.title}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-primary w-100">
              Görev Ekle
            </button>
          </div>
        </div>

        <div className="mb-2">
          <textarea
            className="form-control"
            rows="3"
            placeholder="Görev açıklaması (isteğe bağlı)"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="btn btn-outline-info btn-sm"
          onClick={handleSummarize}
          disabled={isSummarizing || newDescription.trim() === ""}
        >
          {isSummarizing ? "Özetleniyor..." : "🤖 AI ile Özetle"}
        </button>
      </form>

      <table className="table table-bordered bg-white shadow-sm">
        <thead>
          <tr>
            <th>Görev</th>
            <th>Proje</th>
            <th>Durum</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{getProjectName(task.projectId)}</td>
              <td>
                <span className={`badge bg-${task.isCompleted ? "success" : "secondary"}`}>
                  {task.isCompleted ? "Tamamlandı" : "Bekliyor"}
                </span>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleToggleComplete(task)}
                  >
                    Durumu Değiştir
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    Sil
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tasks;