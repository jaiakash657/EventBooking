const router = require("express").Router();
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
  const { eventId, seats } = req.body;
  const event = await Event.findById(eventId);

  if (event.availableSeats < seats)
    return res.status(400).json({ msg: "Not enough seats" });

  event.availableSeats -= seats;
  await event.save();

  const booking = await Booking.create({
    userId: req.user.id,
    eventId,
    seatsBooked: seats,
    paymentStatus: "PAID"
  });

  res.json(booking);
});

router.get("/my", auth, async (req, res) => {
  const bookings = await Booking.find({ userId: req.user.id });
  res.json(bookings);
});

module.exports = router;
