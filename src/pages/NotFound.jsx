import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container not-found-page">
      <h1 className="error-code">404</h1>

      <h2>Page Not Found</h2>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="home-btn">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;