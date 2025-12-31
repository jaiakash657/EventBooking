import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h3>🎟️ Event Booking</h3>
      <div className="nav-links">
        <Link to="/">Events</Link>
        <Link to="/bookings">My Bookings</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </div>
  );
}
