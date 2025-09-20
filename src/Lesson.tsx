import { Link, useParams } from "react-router-dom";

const lessons = {
  1: {
    1: {
      title: "Setting up React Router",
      content:
        "Learn how to install and configure React Router in your React application.",
    },
    2: {
      title: "Basic Navigation",
      content: "Understand Link and NavLink components for navigation.",
    },
    3: {
      title: "Route Parameters",
      content: "Extract dynamic values from URLs using useParams hook.",
    },
  },
  2: {
    1: {
      title: "Nested Routes",
      content: "Build complex layouts with nested routing patterns.",
    },
    2: {
      title: "Route Guards",
      content: "Implement authentication and authorization guards.",
    },
    3: {
      title: "Programmatic Navigation",
      content: "Navigate programmatically using useNavigate hook.",
    },
  },
  3: {
    1: {
      title: "Protected Routes",
      content: "Create routes that require authentication.",
    },
    2: {
      title: "Login Redirects",
      content: "Redirect users after successful login.",
    },
  },
  4: {
    1: {
      title: "Layout Components",
      content: "Build reusable layout components with Outlet.",
    },
    2: {
      title: "Outlet Usage",
      content: "Master the Outlet component for nested routing.",
    },
  },
  5: {
    1: {
      title: "useParams Hook",
      content: "Extract URL parameters in your components.",
    },
    2: {
      title: "useSearchParams Hook",
      content: "Handle query parameters and search functionality.",
    },
  },
};

function Lesson() {
  const { id, lessonId } = useParams<{ id: string; lessonId: string }>();
  const courseId = id ? parseInt(id) : 0;
  const lessonNumber = lessonId ? parseInt(lessonId) : 0;

  const lesson =
    lessons[courseId as keyof typeof lessons]?.[
      lessonNumber as keyof (typeof lessons)[1]
    ];

  if (!lesson) {
    return (
      <div className="page">
        <h1>Lesson Not Found</h1>
        <p>The lesson you're looking for doesn't exist.</p>
        <Link to="/courses" className="button">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{lesson.title}</h1>
      <p>{lesson.content}</p>

      <div className="lesson-content">
        <h2>Lesson Content</h2>
        <p>
          This is a demonstration of nested routing with multiple URL
          parameters.
        </p>
        <p>
          Notice how both the course ID and lesson ID are extracted from the
          URL.
        </p>

        <div className="lesson-example">
          <h3>Example Code:</h3>
          <pre>
            {`const { id, lessonId } = useParams<{ id: string; lessonId: string }>()
// id = "${id}"
// lessonId = "${lessonId}"`}
          </pre>
        </div>
      </div>

      <div className="lesson-navigation">
        <Link to={`/course/${courseId}`} className="button">
          Back to Course
        </Link>
        <Link to="/courses" className="button">
          All Courses
        </Link>
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>Nested route parameters (/course/:id/lesson/:lessonId)</li>
          <li>Multiple useParams extractions</li>
          <li>Deep nested routing structure</li>
          <li>Breadcrumb navigation patterns</li>
        </ul>
        <p>
          <strong>Current Course ID:</strong> {id}
        </p>
        <p>
          <strong>Current Lesson ID:</strong> {lessonId}
        </p>
      </div>
    </div>
  );
}

export default Lesson;
