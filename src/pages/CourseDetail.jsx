import { useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import Footer from "../components/Footer";

function CourseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (course) => course.slug === slug
  );

  if (!course) {
    return (
      <main className="container not-found-page">
        <h1>Course Not Found</h1>
        <p>
          Sorry, we couldn't find the course you're looking for.
        </p>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          Back Home
        </button>
      </main>
    );
  }

  return (
    <>
      <main className="container detail-page">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <span
          className={
            course.category === "Beginner"
              ? "badge beginner"
              : "badge intermediate"
          }
        >
          {course.category}
        </span>

        <h1>{course.title}</h1>

        <p className="duration">
          ⏱ {course.duration}
        </p>

        <p className="description">
          {course.description}
        </p>

        <h2>Topics Covered</h2>

        <ul className="topics">
          {course.topics.map((topic) => (
            <li key={topic}>✓ {topic}</li>
          ))}
        </ul>
      </main>

      <Footer />
    </>
  );
}

export default CourseDetail;