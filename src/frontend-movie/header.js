import { useNavigate } from "react-router-dom";
function Header() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };
    return (
        <div className="flex justify-between items-center bg-gray-900 text-white px-8 py-4">

            <h1 className="text-2xl font-bold">
                🎬 MovieTicket
            </h1>

            <ul className="flex gap-4 items-center">

                <input
                    type="search"
                    placeholder="🔍 Search Movies..."
                    className="w-80 px-4 py-2 rounded-lg bg-white text-black border border-gray-300  "
                />

                <button
                    onClick={() => navigate("/")}
                    className="cursor-pointer hover:text-red-500"

                >
                    🏡 Home
                </button>

                <button
                    onClick={() => navigate("/profile")}
                    className="cursor-pointer hover:text-red-500"

                >
                    🚹 Profile
                </button>

                <button
                    onClick={() => navigate("/movie")}
                    className="cursor-pointer hover:text-red-500"

                >
                    🎥 Movies
                </button>

                <button
                    onClick={() => navigate("/booking")}
                    className="cursor-pointer hover:text-red-500"

                >
                    🎟️ Booking
                </button>

                <button
                    onClick={() => navigate("/help")}
                    className="cursor-pointer hover:text-red-500"

                >
                    ⚠️ Help
                </button>
            </ul>

            <div className="flex items-center gap-3">


                {token ? (
                    <button
                        onClick={handleLogout}
                        className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-300 font-medium"
                    >
                        🚪 Logout
                    </button>
                ) : (
                    <button
                        onClick={() => navigate("/signup")}
                        className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-300 font-medium"
                    >
                        👤 Signup
                    </button>
                )}

            </div>

        </div>
    );
}

export default Header;