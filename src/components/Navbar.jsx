import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-3 d-flex justify-content-between">
      <span className="navbar-brand mb-0 h1">AI Task Management</span>

      <div className="d-flex align-items-center">
        {user && (
          <span className="text-white me-3">
            {user.email}
          </span>
        )}
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Çıkış Yap
        </button>
      </div>
    </nav>
  );
}

export default Navbar;