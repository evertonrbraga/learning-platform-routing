import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Courses from "./Courses";
import CourseDetail from "./CourseDetail";
import Lesson from "./Lesson";
import Profile, {
  ProfileInfo,
  ProfileSettings,
  ProfileHistory,
} from "./Profile";
import Search from "./Search";
import NotFound from "./NotFound";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="search" element={<Search />} />
        <Route path="courses" element={<Courses />} />
        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="course/:id/lesson/:lessonId" element={<Lesson />} />

        {/* Protected routes */}
        <Route path="app" element={<ProtectedRoute />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />}>
            <Route index element={<ProfileInfo />} />
            <Route path="settings" element={<ProfileSettings />} />
            <Route path="history" element={<ProfileHistory />} />
          </Route>
        </Route>

        {/* 404 fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
