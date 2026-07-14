import Header from "./header";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";
export default function Signup() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div className="min-h-screen flex justify-center items-center bg-gray-100">

        <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">

          <h1 className="text-3xl font-bold text-center text-green-500 mb-6">
            Signup
          </h1>

          <input
            type="text"
            placeholder="👤 Enter Username"
            className="w-full border border-gray-300 rounded-md p-3 mb-4 outline-none text-black"
          />

          <input
            type="email"
            placeholder="📧 Enter Email"
            className="w-full border border-gray-300 rounded-md p-3 mb-4 outline-none text-black"
          />

          <input
            type="password"
            placeholder="🔒 Enter Password"
            className="w-full border border-gray-300 rounded-md p-3 mb-4 outline-none text-black"
          />

          <input
            type="password"
            placeholder="🔐 Confirm Password"
            className="w-full border border-gray-300 rounded-md p-3 mb-6 outline-none text-black"
          />

          <button
            className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600"
          >
            Create Account
          </button>

          <p className="text-center mt-5 text-gray-600">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-500 cursor-pointer font-semibold"
            >
              Login
            </span>
          </p>

        </div>

      </div>

      <Footer />
    </>
  );
}