import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Navbar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>🏫</span>
        <h2>School</h2>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/attendance">📊 Attendance</NavLink>
        <NavLink to="/fees">💰 Fees</NavLink>
        <NavLink to="/gallery">🖼️ Gallery</NavLink>
        <NavLink to="/homework">📘 Homework</NavLink>
        <NavLink to="/timetable">⏰ Time Table</NavLink>
        <NavLink to="/achievement">🏆 Achievement</NavLink>
        <NavLink to="/notice">📢 Notice Board</NavLink>
      </nav>

      <div className="sidebar-footer">
        <button>⚙ Settings</button>
      </div>
    </aside>
  );
}

export default Navbar;
