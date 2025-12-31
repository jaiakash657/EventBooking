# 🎟️ Event Booking System (MERN Stack)

A full-stack **Event Booking System** built using the **MERN stack** that allows users to browse events, book tickets, and manage bookings, while admins can manage and seed events.  
This project demonstrates real-world concepts like authentication, role-based access, database consistency, and dynamic UI updates.

---

## 🚀 Features

### 👤 User Features
- User Registration & Login (JWT Authentication)
- Browse available events
- View event details (date, location, price, seats)
- Book tickets for events
- View personal bookings
- Real-time seat availability updates

### 🛠️ Admin Features
- Admin-only access to manage events
- Seed sample events into the database (one-click)
- Role-based authorization

---

## 🧰 Tech Stack

### Frontend
- React (Vite)
- CSS (Custom, responsive UI)
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT (Authentication)
- bcryptjs (Password hashing)

---

## 🗂️ Project Structure

EventBooking/
│
├── backend/
│ ├── models/
│ │ ├── User.js
│ │ ├── Event.js
│ │ └── Booking.js
│ ├── routes/
│ │ ├── auth.js
│ │ ├── events.js
│ │ └── bookings.js
│ ├── middleware/
│ │ └── auth.js
│ ├── server.js
│ └── .env
│
└── frontend/
├── src/
│ ├── components/
│ │ └── Navbar.jsx
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── Events.jsx
│ │ ├── MyBookings.jsx
│ │ └── Admin.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css

yaml
Copy code

---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
▶️ How to Run the Project
1️⃣ Backend Setup
bash
Copy code
cd backend
npm install
npm run dev
Backend runs on:

arduino
Copy code
http://localhost:5000
2️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm run dev
Frontend runs on:

arduino
Copy code
http://localhost:5173
🧪 Sample Data (Events)
To quickly add demo events:

bash
Copy code
POST http://localhost:5000/api/events/seed
This inserts sample events like:

AI & Cloud Conference

React Developers Meetup

Cybersecurity Workshop

🔐 Authentication Flow
Passwords are hashed using bcryptjs

JWT tokens are generated on login

Protected routes require JWT in Authorization header

Admin routes are restricted using role-based checks

🌍 Real-World Relevance
This project is inspired by platforms like:

Eventbrite

Ticketmaster

It addresses real-world problems such as:

Seat availability consistency

Secure authentication

Role-based access

Dynamic UI updates from backend data

📸 Screens Covered (for Submission)
Login & Registration

Event Listing (dynamic cards)

Booking flow

Admin panel

MongoDB Atlas integration

🧠 Key Learnings
MERN stack integration

JWT-based authentication

MongoDB schema design

Handling duplicate records & errors

Full-stack debugging and deployment readiness

👨‍💻 Author

Jai Akash
B.Tech Computer Science
Full Stack Developer

✅ Status
✔ Completed
✔ Fully functional
Open for Contribution
