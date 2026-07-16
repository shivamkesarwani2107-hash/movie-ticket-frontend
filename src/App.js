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
import ProtectedRoute from "./frontend-movie/ProtectedRoute";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/movie"
          element={
            <ProtectedRoute>
              <Movie />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ticket"
          element={
            <ProtectedRoute>
              <Ticket />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        <Route
          path="/help"
          element={
            <ProtectedRoute>
              <Help />
            </ProtectedRoute>
          }
        />

        <Route
          path="/goodbye"
          element={
              <Goodbye />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
export default App;