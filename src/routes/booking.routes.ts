import { Router } from "express";
import { createBooking, getBookings } from "../controllers/booking.controller";

const router = Router();

router.post("/create/bookings", createBooking);
router.get("/list/bookings", getBookings);

export default router;
