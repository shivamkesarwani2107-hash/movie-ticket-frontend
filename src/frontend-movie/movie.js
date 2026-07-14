import { useNavigate } from "react-router-dom";

export default function Movie() {
    const navigate = useNavigate();
  return (
    <>

      <div className="min-h-screen bg-gray-100 py-10">

        <h1 className="text-4xl font-bold text-center text-red-500 mb-10">
          🎥 Movies
        </h1>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {/* Movie Card 1 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition duration-300">

            <img
              src="https://picsum.photos/300/400?1"
              alt="Movie"
              className="w-full h-72 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">Avengers Endgame</h2>

              <p className="text-gray-600 mt-2">
                ⭐ 9.5 | Action • Adventure
              </p>

              <button 
              onClick={()=>navigate("/booking")}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600">
                🎟️ Book Now
              </button>
            </div>

          </div>

          {/* Movie Card 2 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition duration-300">

            <img
              src="https://picsum.photos/300/400?2"
              alt="Movie"
              className="w-full h-72 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">Jawan</h2>

              <p className="text-gray-600 mt-2">
                ⭐ 8.8 | Action • Thriller
              </p>

              <button 
              onClick={()=>navigate("/booking")}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600">
                🎟️ Book Now
              </button>
            </div>

          </div>

          {/* Movie Card 3 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition duration-300">

            <img
              src="https://picsum.photos/300/400?3"
              alt="Movie"
              className="w-full h-72 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">Pushpa 2</h2>

              <p className="text-gray-600 mt-2">
                ⭐ 9.1 | Action • Drama
              </p>

              <button 
              onClick={()=>navigate("/booking")}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600">
                🎟️ Book Now
              </button>
            </div>

          </div>

          {/* Movie Card 4 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition duration-300">

            <img
              src="https://picsum.photos/300/400?4"
              alt="Movie"
              className="w-full h-72 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">Kalki 2898 AD</h2>

              <p className="text-gray-600 mt-2">
                ⭐ 8.9 | Sci-Fi • Action
              </p>

              <button 
              onClick={()=>navigate("/booking")}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600">
                🎟️ Book Now
              </button>
            </div>

          </div>

        </div>

      </div>

    </>
  );
}