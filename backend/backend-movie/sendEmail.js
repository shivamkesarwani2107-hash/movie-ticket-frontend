import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendBookingEmail = async ({
    email,
    movieName,
    theatre,
    date,
    time,
    seats,
    payment,
}) => {

    try {

        const mailOptions = {

            from: process.env.EMAIL_USER,

            to: email,

            subject: "🎟️ Movie Ticket Booking Confirmed",

            html: `
            <div style="max-width:600px;margin:auto;padding:20px;font-family:Arial;background:#f5f5f5;border-radius:10px;">

                <h1 style="text-align:center;color:#e50914;">
                    🎬 Movie Ticket Booking
                </h1>

                <h2 style="color:green;text-align:center;">
                    Booking Confirmed ✅
                </h2>

                <p>Hello,</p>

                <p>Your movie ticket has been booked successfully.</p>

                <table style="width:100%;border-collapse:collapse;">

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Movie</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${movieName}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Theatre</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${theatre}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Date</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${date}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Show Time</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${time}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Seats</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${seats}
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:10px;border:1px solid #ddd;"><b>Payment</b></td>
                        <td style="padding:10px;border:1px solid #ddd;">
                            ${payment}
                        </td>
                    </tr>

                </table>

                <br>

                <h3 style="text-align:center;color:#2196f3;">
                    🍿 Enjoy Your Movie
                </h3>

                <p style="text-align:center;">
                    Thank you for booking with Movie Ticket.
                </p>

            </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log("✅ Booking Email Sent Successfully");

    } catch (err) {

        console.log("❌ Email Error:", err.message);

    }

};

export default sendBookingEmail;