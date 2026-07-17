import { useNavigate } from "react-router-dom";
import Header from "./header";
import { useState } from "react";

export default function Booking() {
  const [movieName, setMovieName] = useState("");
  const [theatre, setTheatre] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState("");
  const [payment, setPayment] = useState("");

  const navigate = useNavigate();

  const handleBooking = async () => {
    const response = await fetch("http://localhost:4000/booking", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",

        Authorization:

          `Bearer ${localStorage.getItem("token")}`
      },

      body: JSON.stringify({

        movieName,
        theatre,
        date,
        time,
        seats,
        payment

      })

    });




    const data = await response.json();

    if (response.ok) {

      localStorage.setItem(
        "booking",
        JSON.stringify(data.booking)
      );

      alert(data.message);

      setMovieName("");
      setTheatre("");
      setDate("");
      setTime("");
      setSeats("");
      setPayment("");

      navigate("/payment");

    } else {

      alert(data.message);

    }
  }

  return (

    <>
      <Header />

      <div className="min-h-screen bg-gray-100 py-10">

        <h1 className="text-4xl font-bold text-center text-red-500 mb-8">
          🎟️ Book Your Ticket
        </h1>

        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="font-semibold">🎬 Movie Name</label>
              <input
                type="text"
                placeholder="Enter Movie Name"
                value={movieName}
                onChange={(e) => setMovieName(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">🏢 Theatre</label>
              <input
                type="text"
                placeholder="Enter Theatre Name"
                value={theatre}
                onChange={(e) => setTheatre(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">📅 Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold">⏰ Show Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">💺 Number of Seats</label>
              <input
                type="number"
                placeholder="Enter Seats"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">💳 Payment Method</label>

              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              >
                <option value="">Select Payment Method</option>
                <option value="UPI">UPI</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Net Banking">Net Banking</option>
              </select>

            </div>

          </div>

          <button
            onClick={handleBooking}
            className="w-full mt-6 bg-red-500 text-white py-3 rounded-md hover:bg-red-600">
            🎟️ Confirm Booking
          </button>

        </div>

      </div>
    </>
  );
}