import { z } from "zod";

export const bookingValidation = z.object({
    name: z.string().min(3).trim(),
    email: z.string().email().trim().toLowerCase(),
    phone: z.string().length(10, { message: "phonenumber must be 10 numbers" }).trim(),
    checkIn: z.string().trim(),
    checkOut: z.string().trim(),
    guests: z.number().min(1),
    roomType: z.string().min(3).trim()
});

export type BookingInput = z.infer<typeof bookingValidation>;
