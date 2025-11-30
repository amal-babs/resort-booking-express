import mongoose, { Schema, Document } from "mongoose";

export interface BookingDocument extends Document {
    name: string;
    email: string;
    phone: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    roomType: string;
}

const bookingSchema = new Schema<BookingDocument>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        checkIn: { type: Date, required: true },
        checkOut: { type: Date, required: true },
        guests: { type: Number, required: true },
        roomType: { type: String, required: true }
    },
    { timestamps: true }
);

export default mongoose.model<BookingDocument>("Booking", bookingSchema);
