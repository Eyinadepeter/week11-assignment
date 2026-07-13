import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course.slug}`} className="course-card">
      <span
        className={
          course.category === "Beginner"
            ? "badge beginner"
            : "badge intermediate"
        }
      >
        {course.category}
      </span>

      <h3>{course.title}</h3>

      <p className="duration">⏱ {course.duration}</p>

      <span className="view-course">
        View Course →
      </span>
    </Link>
  );
}

export default CourseCard;