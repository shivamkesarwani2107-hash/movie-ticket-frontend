import Header from "./header";
import { useNavigate } from "react-router-dom";

export default function Goodbye() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 flex justify-center items-center">

        <div className="bg-white w-[400px] p-8 rounded-lg shadow-lg text-center">

          <h1 className="text-4xl mb-3">👋</h1>

          <h2 className="text-3xl font-bold text-red-500">
            Goodbye!
          </h2>

          <p className="text-gray-600 mt-3">
            You have been logged out successfully.
          </p>

          <p className="text-gray-500 mt-1">
            Thank you for using MovieTicket.
          </p>

          <div className="flex gap-4 mt-8">

            <button
              onClick={() => navigate("/")}
              className="flex-1 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
            >
              🏠 Home
            </button>

            <button
              onClick={() => navigate("/login")}
              className="flex-1 bg-green-500 text-white py-2 rounded-md hover:bg-green-600"
            >
              🔐 Login
            </button>

          </div>

        </div>

      </div>
    </>
  );
}