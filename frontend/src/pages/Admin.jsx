import axios from "axios";

export default function Admin() {
  const seed = async () => {
    await axios.post("http://localhost:5000/api/events/seed");
    alert("Sample events created");
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>
      <button onClick={seed}>Add Sample Events</button>
    </div>
  );
}
