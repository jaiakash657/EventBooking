const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// Get all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch events" });
  }
});

// Create event (admin only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access only" });
    }

    const event = await Event.create({
      ...req.body,
      availableSeats: req.body.totalSeats
    });

    res.json(event);
  } catch (err) {
    res.status(500).json({ msg: "Failed to create event" });
  }
});

// 🔥 Seed sample events (TEMP / DEMO)
router.post("/seed", async (req, res) => {
  try {
    await Event.deleteMany();

    const sampleEvents = [
      {
        title: "AI & Cloud Conference",
        description: "Deep dive into AI, Cloud, and DevOps trends",
        date: "2025-02-10",
        location: "Chennai",
        price: 500,
        totalSeats: 100,
        availableSeats: 100
      },
      {
        title: "React Developers Meetup",
        description: "Frontend best practices and live demos",
        date: "2025-02-15",
        location: "Bangalore",
        price: 0,
        totalSeats: 60,
        availableSeats: 60
      },
      {
        title: "Cybersecurity Workshop",
        description: "Hands-on security & malware analysis",
        date: "2025-03-01",
        location: "Hyderabad",
        price: 750,
        totalSeats: 40,
        availableSeats: 40
      }
    ];

    await Event.insertMany(sampleEvents);
    res.json({ msg: "Sample events added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Seeding failed" });
  }
});

module.exports = router;
