import axios from "axios";
import { useEffect, useState } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/bookings/my", {
      headers: { Authorization: localStorage.getItem("token") }
    }).then(res => setBookings(res.data));
  }, []);

  return (
    <ul>
      {bookings.map(b => (
        <li key={b._id}>{b.seatsBooked} seats booked</li>
      ))}
    </ul>
  );
}
