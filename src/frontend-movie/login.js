import Header from "./header";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="min-h-screen flex justify-center items-center bg-gray-100">

        <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg">

          <h1 className="text-3xl font-bold text-center text-red-500 mb-6">
            Login
          </h1>



          <input
            type="email"
            placeholder="📧 Enter Email"
            className="w-full border border-gray-300 rounded-md p-3 mb-4 outline-none text-black"
          />

          <input
            type="password"
            placeholder="🔒 Enter Password"
            className="w-full border border-gray-300 rounded-md p-3 mb-6 outline-none text-black"
          />

          <button
            className="w-full bg-red-500 text-white py-3 rounded-md hover:bg-red-600"
          >
            Login
          </button>

          <p className="text-center mt-5 text-gray-600">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-red-500 cursor-pointer font-semibold"
            >
              Create Account
            </span>
          </p>

        </div>

      </div>

      <Footer />
    </>
  );
}