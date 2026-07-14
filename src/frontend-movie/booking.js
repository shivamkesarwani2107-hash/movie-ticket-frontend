import Header from "./header";
import Footer from "./footer";

export default function Booking() {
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
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">🏢 Theatre</label>
              <input
                type="text"
                placeholder="Enter Theatre Name"
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">📅 Date</label>
              <input
                type="date"
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold">⏰ Show Time</label>
              <input
                type="time"
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">💺 Number of Seats</label>
              <input
                type="number"
                placeholder="Enter Seats"
                className="w-full border rounded-md p-3 mt-2 mb-4 outline-none"
              />

              <label className="font-semibold">💳 Payment Method</label>

              <select className="w-full border rounded-md p-3 mt-2 mb-4 outline-none">
                <option>UPI</option>
                <option>Debit Card</option>
                <option>Credit Card</option>
                <option>Net Banking</option>
              </select>
            </div>

          </div>

          <button className="w-full mt-6 bg-red-500 text-white py-3 rounded-md hover:bg-red-600">
            🎟️ Confirm Booking
          </button>

        </div>

      </div>

      <Footer />
    </>
  );
}