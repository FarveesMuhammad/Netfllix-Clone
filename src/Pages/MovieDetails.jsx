import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { baseURL, API_KEY } from "../constants/constants";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    async function fetchMovie() {
      try {
        setIsLoading(true);
        const res = await axios.get(`${baseURL}/movie/${id}`, {
          params: { api_key: API_KEY },
        });
        setMovie(res.data);
      } catch (error) {
        console.error("Error fetching movie details", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMovie();
  }, [id]);

  const handleWatchNow = async () => {
    try {
      const res = await axios.get(`${baseURL}/movie/${id}/videos`, {
        params: { api_key: API_KEY },
      });

      const fetchedTrailer = res.data.results.find(
        (video) => video.site === "YouTube" && video.type === "Trailer"
      );
      if (fetchedTrailer) {
        setTrailer(fetchedTrailer);
        setShowTrailer(true);
      } else {
        alert("No trailer found for this movie");
      }
    } catch (err) {
      console.error("Error fetching trailer", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Movie not found</div>
      </div>
    );
  }

  const formatReleaseDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative">
        {movie.backdrop_path && (
          <div className="relative h-96 lg:h-screen">
            <img
              src={`https://image.tmdb.org/t/p/w1920_and_h800_multi_faces${movie.backdrop_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
          </div>
        )}

        <div className="absolute inset-0 flex items-end lg:items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Poster */}
              <div className="lg:col-span-1">
                <div className="w-full max-w-sm mx-auto lg:mx-0">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full rounded-lg shadow-2xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                    {movie.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm lg:text-base">
                    <span className="bg-red-600 px-3 py-1 rounded-full font-semibold">
                      {movie.vote_average.toFixed(1)} ⭐
                    </span>
                    {movie.release_date && (
                      <span className="text-gray-300">
                        {formatReleaseDate(movie.release_date)}
                      </span>
                    )}
                    {movie.runtime && (
                      <span className="text-gray-300">
                        {formatRuntime(movie.runtime)}
                      </span>
                    )}
                    {movie.adult && (
                      <span className="border border-gray-400 px-2 py-1 text-xs">
                        18+
                      </span>
                    )}
                  </div>

                  {movie.genres && movie.genres.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {movie.genres.map((genre) => (
                        <span
                          key={genre.id}
                          className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm"
                        >
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-3xl">
                    {movie.overview}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
                      onClick={handleWatchNow}
                    >
                      ▶ Watch Now
                    </button>
                    {showTrailer && trailer && (
                      <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
                        <iframe
                          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                          title={trailer.name}
                          className="w-full h-full absolute inset-0"
                          
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                        ></iframe>
                        <button
                          onClick={() => setShowTrailer(false)}
                          className="absolute top-4 right-4 text-white text-3xl"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Movie Details</h2>
            <div className="space-y-4">
              {movie.budget > 0 && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Budget:</span>
                  <span>${movie.budget.toLocaleString()}</span>
                </div>
              )}
              {movie.revenue > 0 && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Revenue:</span>
                  <span>${movie.revenue.toLocaleString()}</span>
                </div>
              )}
              {movie.production_companies?.length > 0 && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Production:</span>
                  <span>{movie.production_companies[0].name}</span>
                </div>
              )}
              {movie.spoken_languages?.length > 0 && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Languages:</span>
                  <span>
                    {movie.spoken_languages
                      .map((lang) => lang.english_name)
                      .join(", ")}
                  </span>
                </div>
              )}
              {movie.status && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Status:</span>
                  <span>{movie.status}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Additional Information</h2>
            <div className="space-y-4">
              <div className="bg-gray-900 rounded-lg p-6">
                <h3 className="font-semibold mb-3">Rating & Reviews</h3>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">
                      {movie.vote_average.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-400">IMDb Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">
                      {movie.vote_count.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Total Votes</div>
                  </div>
                </div>
              </div>

              {movie.homepage && (
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="font-semibold mb-3">Official Links</h3>
                  <a
                    href={movie.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-500 hover:text-red-400 transition-colors duration-200"
                  >
                    Visit Official Website →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
