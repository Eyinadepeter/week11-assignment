import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <span>📚</span> Course Catalog
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            All Courses
          </NavLink>

          <NavLink
            to="/category/Beginner"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Beginner
          </NavLink>

          <NavLink
            to="/category/Intermediate"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Intermediate
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;