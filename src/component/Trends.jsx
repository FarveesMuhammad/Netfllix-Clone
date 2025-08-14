import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import axios from "../axios";
import { API_KEY } from "../constants/constants";
import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";



function Trends() {
  const {currentUser} = useAuth()
  const [movies,setMovies] = useState([])

  useEffect(()=>{
      axios.get(`https://api.themoviedb.org/3/trending/movie/day`,{
        params : {api_key : API_KEY}
      })
      .then((res)=>{
        console.log(res.data.results[0])
        setMovies(res.data.results)
      })
      .catch((err)=>{
        console.error("error fetching movies",err)
      })
  },[])

  return (
    <div className="px-30 pt-5">
      <div className="font-bold text-2xl mb-4">Trending now</div>
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={15}
        slidesPerGroup={5}
        centeredSlidesBounds
        style={{
          paddingLeft: "40px",
          paddingRight: "40px",
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        
        {movies.map((movie, index) => (
          <SwiperSlide key={movie.id}>
            <div className="relative min-w-[200px] flex-shrink-0">
              {currentUser ? (

              <Link to={`/movie/${movie.id}`}>
              <img
                className="rounded-xl w-[200px] h-[250px] object-cover"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title || movie.name}
              />
              </Link>
              ) : (
                  <img
                className="rounded-xl w-[200px] h-[250px] object-cover"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title || movie.name}
              />
              )}
              <div className="absolute bottom-2 left-[-10px] text-stroke-white text-white text-7xl font-extrabold pointer-events-none select-none">
                {index + 1}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Trends;
