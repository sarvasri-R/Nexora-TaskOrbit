
import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate
} from 'react-router-dom';

import './App.css';

import Calendar from './pages/Calendar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Tasks from './pages/Tasks.jsx';
import Progress from './pages/Progress.jsx';

import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';

// Protected Route
function ProtectedRoute({ children }) {
  const loggedInUser = localStorage.getItem('loggedInUser');

  return loggedInUser
    ? children
    : <Navigate to="/" replace />;
}

// Main Layout
function MainLayout({ search, setSearch }) {
  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <Navbar search={search} setSearch={setSearch} />
        <Outlet />
      </div>
    </div>
  );
}

// Main App
function App() {

  const [search, setSearch] = useState('');

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          element={
            <ProtectedRoute>
              <MainLayout
                search={search}
                setSearch={setSearch}
              />
            </ProtectedRoute>
          }
        >

          <Route
            path="/dashboard"
            element={<Dashboard tasks={tasks} />}
          />

          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={tasks}
                setTasks={setTasks}
                search={search}
              />
            }
          />

          <Route
            path="/calendar"
            element={<Calendar tasks={tasks} />}
          />

          <Route
            path="/progress"
            element={<Progress tasks={tasks} />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
