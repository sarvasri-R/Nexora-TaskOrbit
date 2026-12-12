
import { NavLink, Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Nexora<span> .</span></h2>

      <p className="sidebar-label">WORKSPACE</p>

      <NavLink to="/dashboard">▦ Dashboard</NavLink>
      <NavLink to="/tasks">✓ My Tasks</NavLink>
      <NavLink to="/progress">◷ Progress</NavLink>
      <NavLink to="/calendar">▣ Calendar</NavLink>

      <div className="sidebar-bottom">
       <Link
  to="/"
  onClick={() => localStorage.removeItem('loggedInUser')}
>
  ↪ Logout
</Link>
      </div>
    </div>
  );
}

export default Sidebar;
