import mongoose from "mongoose";
const bookingSchema = new mongoose.Schema({

    movieName: {
        type: String,
        trim: true,
        required: true
    },

    theatre: {
        type: String,
        required: true,
        trim: true,
    },

    date: {
        type: String,
        required: true,
    },

    time: {
        type: String,
        required: true,
    },
    
    seats: {
        type: Number,
        required: true,
    },

    payment: {
        type: String,
        required: true,
    },
},
    {
        timestamps: true,
    }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;