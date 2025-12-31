# Event Booking System (MERN Stack)

A full-stack Event Booking System built using the MERN stack. The application allows users to browse events, book tickets, and manage bookings with secure authentication. Admin users can manage and seed events for demonstration purposes.

---

## Features

### User Features
- User registration and login using JWT authentication
- Browse available events
- View event details such as date, location, price, and seat availability
- Book tickets for events
- Real-time seat availability updates

### Admin Features
- Admin-only access for event management
- Ability to seed sample events into the database for demo/testing

---

## Tech Stack

### Frontend
- React (Vite)
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

---

## Project Structure

EventBooking  
├── backend  
│   ├── models  
│   ├── routes  
│   ├── middleware  
│   ├── server.js  
│   └── .env  
│  
└── frontend  
    ├── src  
    ├── public  
    └── index.html  

---

## Environment Variables

Create a `.env` file inside the `backend` directory with the following values:

MONGO_URI=your_mongodb_connection_string  
PORT=5000  
JWT_SECRET=your_jwt_secret  

---

## Setup Instructions

### Backend Setup
1. Navigate to the backend folder  
2. Install dependencies  
3. Start the backend server  

Commands:
- npm install  
- npm run dev  

Backend will run at:  
http://localhost:5000  

---

### Frontend Setup
1. Navigate to the frontend folder  
2. Install dependencies  
3. Start the frontend server  

Commands:
- npm install  
- npm run dev  

Frontend will run at:  
http://localhost:5173  

---

## Sample Data (Optional)

To populate the database with sample events for demonstration:

POST request to:  
http://localhost:5000/api/events/seed  

This will insert multiple sample events into the database.

---

## Authentication Flow

- User passwords are securely hashed using bcrypt
- JWT tokens are generated during login
- Protected routes require a valid JWT token
- Admin routes are restricted using role-based authorization

---

## Real-World Relevance

This project is inspired by real-world event booking platforms such as Eventbrite and Ticketmaster and demonstrates booking, availability checks, and authentication workflows.

---

## Status

- Completed  
- Fully functional  
- Ready for evaluation
