import axios from "axios";
import { useEffect, useState } from "react";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => {
        setEvents(res.data);
        setLoading(false);
      });
  }, []);

  const book = async (id) => {
    try {
      await axios.post(
        "http://localhost:5000/api/bookings",
        { eventId: id, seats: 1 },
        { headers: { Authorization: localStorage.getItem("token") } }
      );
      alert("🎟️ Booking successful");
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.msg || "Booking failed");
    }
  };

  if (loading) {
    return <div className="empty">Loading events...</div>;
  }

  if (events.length === 0) {
    return <div className="empty">No events available</div>;
  }

  return (
    <div className="container">
      <h2>Upcoming Events</h2>

      <div className="event-grid">
        {events.map(e => (
          <div className="event-card" key={e._id}>
            <h3>{e.title}</h3>
            <p>{e.description}</p>

            <p><b>📍 Location:</b> {e.location}</p>
            <p><b>📅 Date:</b> {e.date}</p>
            <p>
              <b>💺 Seats:</b>{" "}
              {e.availableSeats > 0
                ? e.availableSeats
                : "Sold Out"}
            </p>

            <p>
              <b>💰 Price:</b>{" "}
              {e.price === 0 ? "Free" : `₹${e.price}`}
            </p>

            <button
              disabled={e.availableSeats === 0}
              onClick={() => book(e._id)}
            >
              {e.availableSeats === 0 ? "Sold Out" : "Book Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
