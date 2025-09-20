import { Link, useParams } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "React Router Basics",
    description: "Learn the fundamentals of React Router",
    lessons: [
      { id: 1, title: "Setting up React Router", duration: "15 min" },
      { id: 2, title: "Basic Navigation", duration: "20 min" },
      { id: 3, title: "Route Parameters", duration: "25 min" },
    ],
  },
  {
    id: 2,
    title: "Advanced Routing Patterns",
    description: "Master complex routing scenarios",
    lessons: [
      { id: 1, title: "Nested Routes", duration: "30 min" },
      { id: 2, title: "Route Guards", duration: "20 min" },
      { id: 3, title: "Programmatic Navigation", duration: "25 min" },
    ],
  },
  {
    id: 3,
    title: "Route Protection & Auth",
    description: "Implement authentication guards",
    lessons: [
      { id: 1, title: "Protected Routes", duration: "20 min" },
      { id: 2, title: "Login Redirects", duration: "15 min" },
    ],
  },
  {
    id: 4,
    title: "Nested Routes & Outlets",
    description: "Build complex nested layouts",
    lessons: [
      { id: 1, title: "Layout Components", duration: "25 min" },
      { id: 2, title: "Outlet Usage", duration: "20 min" },
    ],
  },
  {
    id: 5,
    title: "URL Parameters & Query Strings",
    description: "Handle dynamic URLs and search",
    lessons: [
      { id: 1, title: "useParams Hook", duration: "20 min" },
      { id: 2, title: "useSearchParams Hook", duration: "25 min" },
    ],
  },
];

function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const courseId = id ? parseInt(id) : 0;
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="page">
        <h1>Course Not Found</h1>
        <p>The course you're looking for doesn't exist.</p>
        <Link to="/courses" className="button">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{course.title}</h1>
      <p>{course.description}</p>

      <div className="course-lessons">
        <h2>Lessons</h2>
        <ul className="lessons-list">
          {course.lessons.map((lesson) => (
            <li key={lesson.id} className="lesson-item">
              <Link to={`/course/${course.id}/lesson/${lesson.id}`}>
                {lesson.title}
              </Link>
              <span className="duration">{lesson.duration}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="course-actions">
        <Link to="/courses" className="button">
          Back to Courses
        </Link>
        <Link to="/search" className="button">
          Search More
        </Link>
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>URL parameters extracted with useParams hook</li>
          <li>Dynamic route matching (/course/:id)</li>
          <li>Nested route links (/course/:id/lesson/:lessonId)</li>
          <li>Navigation between related pages</li>
        </ul>
        <p>
          <strong>Current Course ID:</strong> {id}
        </p>
      </div>
    </div>
  );
}

export default CourseDetail;
