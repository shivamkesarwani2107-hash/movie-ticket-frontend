import Header from "./header";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Profile() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => { 

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }

  }, [navigate]);

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/goodbye");

  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 flex justify-center items-center">

        <div className="bg-white w-[350px] p-6 rounded-lg shadow-lg">

          <div className="text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="Profile"
              className="w-20 h-20 mx-auto rounded-full"
            />

            <h2 className="text-2xl font-bold mt-3">
              {user?.name}
            </h2>

            <p className="text-gray-500">
              {user?.email}
            </p>

          </div>

          <div className="mt-6 space-y-3">

            <p>
              <strong>Name :</strong> {user?.name}
            </p>

            <p>
              <strong>Email :</strong> {user?.email}
            </p>

            <p>
              <strong>Total Bookings :</strong> 5
            </p>

          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-6 bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </div>
    </>
  );
}