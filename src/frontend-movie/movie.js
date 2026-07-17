import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Movie() {

  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    fetch("http://localhost:4000/movie")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <h1 className="text-4xl font-bold text-center text-red-500 mb-10">
        🎥 Movies
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {movies.map((movie) => (

          <div
            key={movie._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >

            <img
              src={movie.image}
              alt="Movie"
              className="w-full h-72 object-cover"
            />

            <div className="p-4">

              <p className="text-gray-600 mt-2">
                Name:- {movie.name}
              </p>

              <p className="text-gray-600 mt-2">
                Lang:- {movie.language}
              </p>

              <p className="text-gray-600 mt-2">
                Duration:- {movie.duration}
              </p>

              <p className="text-red-500 font-bold mt-2">
                Price:- {movie.price}
              </p>

              <button
                onClick={() =>
                  navigate("/booking", {
                    state: { movie }
                  })
                }
                className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
              >
                🎟️ Book Now
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}