import Header from "./header";
import { useNavigate } from "react-router-dom";

export default function Payment() {
    const navigate = useNavigate();

    const booking = JSON.parse(localStorage.getItem("booking"));
    return (
        <>
            <Header />

            <div className="min-h-screen bg-gray-100 flex justify-center items-center">

                <div className="bg-white w-[420px] p-6 rounded-lg shadow-lg">

                    <h1 className="text-2xl font-bold text-center text-green-600 mb-6">
                        ₹ Payment
                    </h1>

                    <input
                        type="text"
                        placeholder="shivam@paytm"
                        className="w-full border rounded-md p-3 mt-2 mb-5 outline-none"
                    />

                    <div className="border rounded-md p-4 mb-5">

                        <div className="flex justify-between mb-2">
                            <span>🎬 Movie</span>
                            <span>{booking?.movieName}</span>
                        </div>

                        <div className="flex justify-between mb-2">
                            <span>💺 Seats</span>
                            <span>{booking?.seats}</span>
                        </div>

                        <div className="flex justify-between mb-2">
                            <span>🏢 Theatre</span>
                            <span>{booking?.theatre}</span>
                        </div>

                        <hr className="my-3" />

                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span className="text-red-500">₹500</span>
                        </div>

                    </div>

                    <button
                        onClick={() => navigate("/ticket")}
                        className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600">
                        Pay Now
                    </button>

                </div>

            </div>

        </>
    );
}