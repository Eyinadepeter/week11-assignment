import { useParams } from "react-router-dom";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

function Category() {
  const { category } = useParams();

  const filteredCourses = courses.filter(
    (course) => course.category === category
  );

  return (
    <>
      <main className="container">
        <div className="section-header">
          <h1>{category} Courses</h1>
          <span>{filteredCourses.length} Courses</span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="course-grid">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No Courses Found</h2>
            <p>
              There are no courses in this category.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Category;