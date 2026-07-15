import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./frontend-movie/home.js";
import Login from "./frontend-movie/login.js";
import Contact from "./frontend-movie/contact.js";
import Movie from "./frontend-movie/movie.js";
import Booking from "./frontend-movie/booking.js";
import Signup from "./frontend-movie/signup.js";
import Help from "./frontend-movie/help.js";
import Ticket from "./frontend-movie/ticket.js";
import Payment from "./frontend-movie/payment.js";
import Profile from "./frontend-movie/profile.js";
import Goodbye from "./frontend-movie/goodbye.js";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/help" element={<Help />} />
        <Route path="/ticket" element={<Ticket />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/goodbye" element={<Goodbye />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App;