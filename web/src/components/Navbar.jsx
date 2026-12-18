import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link className="brand" to="/">Lahore Pocket Guide</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          {isAdmin && <Link to="/admin">Admin</Link>}
          {user ? (
            <>
              <span className="welcome">Hi, {user.name}</span>
              <button className="button button-secondary" type="button" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="button button-secondary" to="/login">Login</Link>
              <Link className="button" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
