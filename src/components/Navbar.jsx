import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-3 d-flex justify-content-between">
      <span className="navbar-brand mb-0 h1">AI Task Management</span>

      <div className="d-flex align-items-center gap-3">
        {user && (
          <span className="text-white">
            {user.email}
          </span>
        )}
        <button className="btn btn-outline-light btn-sm" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Koyu Mod" : "☀️ Açık Mod"}
        </button>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Çıkış Yap
        </button>
      </div>
    </nav>
  );
}

export default Navbar;