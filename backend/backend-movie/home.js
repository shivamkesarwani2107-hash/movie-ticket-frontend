import express from "express";
import "./mongoose.js";
import User from "./user.js";
import cors from "cors";
import bcrypt from "bcryptjs";
import Booking from "./booking.js";
import jwt from "jsonwebtoken";
import auth from "./auth.js";
import Movie from "./movie.js"
import sendBookingEmail from "./sendEmail.js";
import Razorpay from "razorpay";
const app = express();
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.use(cors());
app.use(express.json());


app.get("/", async (req, res) => {
    try {

        const users = await User.find().select("-password");

        res.status(200).json({
            totalUsers: users.length,
            users
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});

app.post("/signup", async (req, resp) => {
    try {

        const { name, email, password, confirmPassword } = req.body;

        if (password !== confirmPassword) {
            return resp.status(400).json({
                message: "Password and Confirm Password do not match",
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return resp.status(400).json({
                message: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

        resp.status(201).json({
            message: "Signup Successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {

        resp.status(500).json({
            message: err.message,
        });

    }
});


app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,

                email: user.email
            },
            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }
        );

        res.status(200).json({

            message: "Login Successful",

            token,

            user: {

                id: user._id,
                name: user.name,
                email: user.email

            }

        });


    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

});

app.post("/booking", auth, async (req, res) => {
    try {

        const {
            movieName,
            theatre,
            date,
            time,
            seats,
            payment,
        } = req.body;

        if (
            !movieName ||
            !theatre ||
            !date ||
            !time ||
            !seats ||
            !payment
        ) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const movie = await Movie.findOne({ name: movieName });

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const slot = movie.slots.find(
            (slot) => slot.time === time
        );

        if (!slot) {
            return res.status(404).json({
                message: "Invalid show time"
            });
        }

        const availableSeats = slot.totalSeats - slot.bookedSeats;

        if (availableSeats < Number(seats)) {
            return res.status(400).json({
                message: "Seats not available",
            });
        }

        slot.bookedSeats += Number(seats);

        await movie.save();



        const booking = await Booking.create({
            movieName,
            theatre,
            date,
            time,
            seats,
            payment,
        });

        await sendBookingEmail({
            email: req.user.email,
            movieName,
            theatre,
            date,
            time,
            seats,
            payment,
        });

        res.status(201).json({
            message: "Booking Successful",
            booking,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
});


app.get("/booking", async (req, resp) => {
    try {
        const booking = await Booking.find();

        resp.status(200).json(booking);
    } catch (err) {

        resp.status(500).json({
            message: err.message
        });

    }
});

app.post("/movie", async (req, resp) => {
    try {
        const { image, name, price, language, duration } = req.body;

        const movie = new Movie({
            image,
            name,
            price,
            language,
            duration,

            slots: [
                {
                    time: "09:00-12:00"
                },
                {
                    time: "12:00-03:00"
                },
                {
                    time: "03:00-06:00"
                },
                {
                    time: "06:00-09:00"
                }
            ]
        });
        await movie.save();

        resp.status(201).json({
            message: "Movie Added Successfully",

            movie
        })
    } catch (err) {

        resp.status(500).json({

            message: err.message

        });

    }
});

app.get("/movie", async (req, resp) => {
    try {
        const movie = await Movie.find();
        resp.status(200).json(movie);

    } catch (err) {

        resp.status(500).json({

            message: err.message

        });

    }

});

app.post("/create-order", async (req, res) => {

    try {

        const { movieName, seats } = req.body;

        const movie = await Movie.findOne({ name: movieName });

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const totalAmount = movie.price * Number(seats);

        const options = {

            amount: totalAmount * 100,

            currency: "INR",

            receipt: "receipt_" + Date.now()

        };

        const order = await razorpay.orders.create(options);

        res.status(200).json({
            order,
            totalAmount
        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});


app.listen(4000, () => {
    console.log("SERVER RUNNING ON PORT 4000");

})