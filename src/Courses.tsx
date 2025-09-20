import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "React Router Basics",
    description: "Learn the fundamentals of React Router",
  },
  {
    id: 2,
    title: "Advanced Routing Patterns",
    description: "Master complex routing scenarios",
  },
  {
    id: 3,
    title: "Route Protection & Auth",
    description: "Implement authentication guards",
  },
  {
    id: 4,
    title: "Nested Routes & Outlets",
    description: "Build complex nested layouts",
  },
  {
    id: 5,
    title: "URL Parameters & Query Strings",
    description: "Handle dynamic URLs and search",
  },
];

function Courses() {
  return (
    <div className="page">
      <h1>Available Courses</h1>
      <p>Click on any course to view details and start learning.</p>

      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <Link to={`/course/${course.id}`} className="button">
              View Course
            </Link>
          </div>
        ))}
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>Dynamic routes with URL parameters (/course/:id)</li>
          <li>Navigation with Link components</li>
          <li>Route parameters will be extracted in CourseDetail component</li>
        </ul>
      </div>
    </div>
  );
}

export default Courses;
