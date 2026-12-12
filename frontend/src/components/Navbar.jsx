
import { useState } from 'react';

function Navbar({ search, setSearch }) {
  

  return (
    <div className="navbar">
      <div className="nav-left">
        <div>
          <h2>Workspace</h2>
          <p>Welcome back! Manage your work.</p>
        </div>
      </div>

      <div className="nav-right">
        <div className="navbar-search">
          <span>⌕</span>
          <input
  type="text"
  placeholder="Search tasks..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
        </div>

        <div className="nav-profile">
          <div className="profile-avatar">N</div>
          <div>
            <h4>Nexora User</h4>
            <p>Workspace Member</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
