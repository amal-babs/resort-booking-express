import { Request, Response } from "express";
import Booking from "../models/booking.model";
import { bookingValidation } from "../validators/booking.validation";
import { ZodError } from "zod";

export const createBooking = async (req: Request, res: Response) => {
    try {
        const validatedData = bookingValidation.parse(req.body);

        const booking = await Booking.create(validatedData);

        res.status(201).json({
            status: true,
            status_code: 201,
            message: "Booking saved successfully",
            data: booking
        });
    } catch (error: any) {
        if (error instanceof ZodError) {
            return res.status(400).json({
                status: false,
                status_code: 400,
                message: error.issues[0].message,
            });
        }
        return res.status(500).json({
            status: false,
            status_code: 500,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const getBookings = async (req: Request, res: Response) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });

        res.json({
            status: true,
            status_code: 200,
            count: bookings.length,
            data: bookings
        });
    } catch (error: any) {
        res.status(500).json({
            status: false,
            status_code: 500,
            message: "Error fetching bookings"
        });
    }
};
