# Basic Learning Platform - React Router Demo

A stripped-down learning platform that demonstrates all essential React Router features with zero styling complexity - just functional components and basic HTML structure.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) to view it in the browser.

### 🔐 Authentication

- **Username:** `admin`
- **Password:** `admin`

## 📚 Learning Objectives

This project demonstrates all essential React Router concepts:

### Core Router Concepts

- ✅ Basic routing setup (BrowserRouter, Routes, Route)
- ✅ Navigation with Link and NavLink
- ✅ URL parameters (:id patterns)
- ✅ Query parameters (?search=term)
- ✅ Nested routing with Outlet
- ✅ Programmatic navigation (useNavigate)
- ✅ Route protection (authentication guard)
- ✅ 404 handling and redirects
- ✅ Route state passing

### Essential Hooks Usage

- ✅ `useParams` - Extract URL parameters in course/lesson pages
- ✅ `useSearchParams` - Handle query strings in search page
- ✅ `useNavigate` - Programmatic navigation after login/logout
- ✅ `useLocation` - Access current route information for breadcrumbs
- ✅ Custom `useAuth` - Simple login state management

## 🗂️ File Structure

```
src/
├── App.tsx              # Main router setup
├── Layout.tsx           # Navigation + Outlet
├── ProtectedRoute.tsx   # Authentication guard
├── useAuth.ts          # Simple auth hook
├── Home.tsx            # Welcome page
├── Login.tsx           # Login form
├── Dashboard.tsx       # Protected dashboard
├── Courses.tsx         # Course listing
├── CourseDetail.tsx    # Course details with URL params
├── Lesson.tsx          # Lesson page with nested params
├── Profile.tsx         # Profile with nested tabs
├── Search.tsx          # Search with query params
└── NotFound.tsx        # 404 fallback
```

## 🛣️ Route Structure

### Public Routes

- `/` - Home page
- `/login` - Login form
- `/courses` - Course listing
- `/course/:id` - Course details
- `/course/:id/lesson/:lessonId` - Lesson page
- `/search` - Search with query parameters

### Protected Routes (`/app/*`)

- `/app/dashboard` - User dashboard
- `/app/profile` - Profile tabs
  - `/app/profile` - Profile info (index route)
  - `/app/profile/settings` - Account settings
  - `/app/profile/history` - Learning history

### Special Routes

- `*` - 404 fallback for unmatched paths

## 🎯 Key Features Demonstrated

### 1. Authentication Flow

- Simple login form (username: `admin`, password: `admin`)
- Protected routes that redirect to login
- Programmatic navigation after login
- Logout functionality

### 2. URL Parameters

- Course ID extraction: `/course/1` → `useParams().id`
- Nested parameters: `/course/1/lesson/2` → `useParams().id` and `useParams().lessonId`

### 3. Query Parameters

- Search functionality: `/search?q=react&type=course`
- URL synchronization with form state
- Filtering based on query parameters

### 4. Nested Routing

- Profile tabs using nested routes
- Layout component with Outlet
- Active tab highlighting with NavLink

### 5. Navigation Patterns

- Link components for basic navigation
- NavLink components with active states
- Programmatic navigation with useNavigate
- Browser history navigation

### 6. Route Protection

- Authentication guard component
- Redirect to login for protected routes
- Preserve intended destination after login

## 🎨 Styling

Minimal, clean CSS with:

- CSS reset and modern typography
- Flexbox layout system
- Active link highlighting
- Responsive design
- Clean form styling
- Info boxes for learning concepts

## 🔧 Development

This project uses:

- **React 19** with TypeScript
- **React Router DOM** for routing
- **Vite** for build tooling
- **ESLint** for code quality

## 📖 Learning Path

1. **Start with Home** - See the overview of features
2. **Try Login** - Experience authentication flow
3. **Browse Courses** - See URL parameters in action
4. **View Course Details** - Understand nested routing
5. **Take a Lesson** - See multiple URL parameters
6. **Search Content** - Learn query parameters
7. **Visit Profile** - Experience tab navigation
8. **Try Invalid URLs** - See 404 handling

## 🎓 Router Concepts in Action

Each page includes "Router Concepts Demonstrated" sections that explain:

- Which React Router features are being used
- How the current URL structure works
- What hooks and components are involved
- Real-world examples of the patterns

This makes it easy to understand not just what's happening, but why and how it applies to real applications.

## 🚀 Next Steps

After mastering these concepts, you can:

- Add more complex authentication flows
- Implement data fetching with route parameters
- Add route-based code splitting
- Build more sophisticated nested layouts
- Add route transitions and animations
- Implement route-based state management

---

**Focus**: Functionality over appearance, Router patterns over UI complexity, Learning concepts over production features.
