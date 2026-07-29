import { useState, useEffect } from "react";
import api from "../services/api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const stats = [
    { label: "Toplam Proje", value: 8, color: "primary" },
    { label: "Toplam Görev", value: 42, color: "success" },
    { label: "Bekleyen Görev", value: 15, color: "warning" },
    { label: "Tamamlanan Görev", value: 27, color: "info" },
  ];

  const chartData = {
    labels: ["Tamamlanan", "Bekleyen", "Devam Eden"],
    datasets: [
      {
        data: [27, 15, 8],
        backgroundColor: ["#0dcaf0", "#ffc107", "#0d6efd"],
      },
    ],
  };

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts?_limit=5").then((response) => {
      setPosts(response.data);
    });
  }, []);

  return (
    <div>
      <h1 className="mb-4">Dashboard</h1>

      <div className="row">
        {stats.map((stat) => (
          <div className="col-md-3 mb-3" key={stat.label}>
            <div className={`card text-white bg-${stat.color} shadow`}>
              <div className="card-body">
                <h6 className="card-title">{stat.label}</h6>
                <p className="card-text fs-3 fw-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card shadow p-3">
            <h5 className="mb-3">Görev Durumu Dağılımı</h5>
            <div style={{ height: "300px" }}>
              <Pie
                data={chartData}
                options={{ maintainAspectRatio: false }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card shadow p-3">
            <h5 className="mb-3">API Testi (JSONPlaceholder)</h5>
            <ul className="list-group">
              {posts.map((post) => (
                <li className="list-group-item" key={post.id}>
                  {post.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;