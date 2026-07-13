import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";
import { courses } from "../data/courses";

function Home() {
  return (
    <>
      <Hero />

      <main className="container">
        <div className="section-header">
          <h2>All Courses</h2>
          <span>{courses.length} Courses</span>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Home;