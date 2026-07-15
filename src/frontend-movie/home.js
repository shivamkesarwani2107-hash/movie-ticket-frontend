import Header from "./header";
import Footer from "./footer";
import Movie from "./movie";  

export default function Home() {
  return (
    <>
      <Header />

      <div className="max-w-7xl mx-auto mt-6 px-4">

        <h1 className="text-4xl font-bold text-center mt-8">
          🎬 Welcome to MovieTicket
        </h1>

        <p className="text-center text-gray-600 mt-3 text-lg">
          Book your favourite movies anytime, anywhere.    
        </p>

        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/021/850/617/small_2x/realistic-cinema-poster-vector.jpg"
          alt="Movie Banner"
          className="w-full mt-5 h-[450px] object-cover rounded-xl shadow-lg"
        />
          
      </div>

      <Movie />

        <img
          src="https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/stream-leadin-web-collection-202210241242.png"
          alt="Banner"
          className="w-full h-1/2 object-cover rounded-xl shadow-lg"
        />


      <Footer />
    </>
  );
}