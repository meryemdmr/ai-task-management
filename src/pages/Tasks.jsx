import { useState } from "react";
import mockProjects from "../data/mockProjects";

// Backend hazır olduğunda bu fonksiyon gerçek bir API çağrısına dönüşecek:
// return api.post("/ai/summarize", { text }).then(res => res.data.summary);
function fakeSummarizeAPI(text) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const summary = text.split(" ").slice(0, 6).join(" ") + "...";
      resolve(summary);
    }, 1500);
  });
}

function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Login sayfası tasarımı", status: "Tamamlandı", projectId: 1, description: "" },
    { id: 2, title: "API bağlantısı kurulumu", status: "Devam Ediyor", projectId: 1, description: "" },
    { id: 3, title: "Dashboard grafik entegrasyonu", status: "Bekliyor", projectId: 2, description: "" },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskProjectId, setNewTaskProjectId] = useState(mockProjects[0]?.id || "");
  const [isSummarizing, setIsSummarizing] = useState(false);

  const statusColors = {
    "Bekliyor": "secondary",
    "Devam Ediyor": "warning",
    "Tamamlandı": "success",
  };

  const statusFlow = {
    "Bekliyor": "Devam Ediyor",
    "Devam Ediyor": "Tamamlandı",
    "Tamamlandı": "Bekliyor",
  };

  const handleStatusChange = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, status: statusFlow[task.status] }
          : task
      )
    );
  };

  const handleAddTask = (e) => {
    e.preventDefault();

    if (newTaskTitle.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      status: "Bekliyor",
      projectId: Number(newTaskProjectId),
      description: newTaskDescription,
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setNewTaskDescription("");
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleSummarize = async () => {
    if (newTaskDescription.trim() === "") return;

    setIsSummarizing(true);
    const summary = await fakeSummarizeAPI(newTaskDescription);
    setNewTaskDescription(summary);
    setIsSummarizing(false);
  };

  const getProjectName = (projectId) => {
    const project = mockProjects.find((p) => p.id === projectId);
    return project ? project.name : "Bilinmeyen Proje";
  };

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
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={newTaskProjectId}
              onChange={(e) => setNewTaskProjectId(e.target.value)}
            >
              {mockProjects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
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
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="btn btn-outline-info btn-sm"
          onClick={handleSummarize}
          disabled={isSummarizing || newTaskDescription.trim() === ""}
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
                <span className={`badge bg-${statusColors[task.status]}`}>
                  {task.status}
                </span>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleStatusChange(task.id)}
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