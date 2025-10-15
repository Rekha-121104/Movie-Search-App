import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/omdbApi';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * MovieDetailsPage Component
 * Displays detailed information about a specific movie
 */
const MovieDetailsPage = () => {
  const { imdbId } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMovieDetails();
  }, [imdbId]);

  /**
   * Fetches detailed movie information
   */
  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getMovieDetails(imdbId);
      setMovie(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles back button click
   */
  const handleBack = () => {
    navigate(-1);
  };

  /**
   * Handles retry button click
   */
  const handleRetry = () => {
    fetchMovieDetails();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <ErrorMessage message={error} onRetry={handleRetry} />
        <button
          onClick={handleBack}
          className="mt-4 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
        >
          ← Back to Search
        </button>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Movie not found
        </h2>
        <button
          onClick={handleBack}
          className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
        >
          ← Back to Search
        </button>
      </div>
    );
  }

  const {
    Title,
    Year,
    Rated,
    Released,
    Runtime,
    Genre,
    Director,
    Writer,
    Actors,
    Plot,
    Language,
    Country,
    Awards,
    Poster,
    Ratings,
    imdbRating,
    imdbVotes,
    Type,
    BoxOffice,
    Production
  } = movie;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="mb-6 flex items-center text-primary-600 hover:text-primary-700 transition-colors"
      >
        <span className="mr-2">←</span>
        Back to Search
      </button>

      {/* Movie Details */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Poster */}
          <div className="md:w-1/3">
            <div className="aspect-[2/3] bg-gray-200">
              <img
                src={Poster !== 'N/A' ? Poster : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMjAwTDEyMCAyMzBIMTgwTDE1MCAyMDBaIiBmaWxsPSIjOUI5QjlCIi8+CjxwYXRoIGQ9Ik0xNTAgMjUwTDEyMCAyODBIMTgwTDE1MCAyNTBaIiBmaWxsPSIjOUI5QjlCIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QjlCIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K'}
                alt={Title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMjAwTDEyMCAyMzBIMTgwTDE1MCAyMDBaIiBmaWxsPSIjOUI5QjlCIi8+CjxwYXRoIGQ9Ik0xNTAgMjUwTDEyMCAyODBIMTgwTDE1MCAyNTBaIiBmaWxsPSIjOUI5QjlCIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QjlCIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';
                }}
              />
            </div>
          </div>

          {/* Movie Information */}
          <div className="md:w-2/3 p-6">
            {/* Title and Basic Info */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{Title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                <span className="text-lg font-medium">{Year}</span>
                <span className="capitalize bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm">
                  {Type}
                </span>
                {Rated && <span className="bg-gray-100 px-2 py-1 rounded text-sm">{Rated}</span>}
                {Runtime && <span>{Runtime}</span>}
              </div>
            </div>

            {/* Plot */}
            {Plot && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Plot Summary</h2>
                <p className="text-gray-700 leading-relaxed">{Plot}</p>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Genre */}
              {Genre && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Genre</h3>
                  <p className="text-gray-700">{Genre}</p>
                </div>
              )}

              {/* Director */}
              {Director && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Director</h3>
                  <p className="text-gray-700">{Director}</p>
                </div>
              )}

              {/* Writer */}
              {Writer && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Writer</h3>
                  <p className="text-gray-700">{Writer}</p>
                </div>
              )}

              {/* Cast */}
              {Actors && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Cast</h3>
                  <p className="text-gray-700">{Actors}</p>
                </div>
              )}

              {/* Release Date */}
              {Released && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Release Date</h3>
                  <p className="text-gray-700">{Released}</p>
                </div>
              )}

              {/* Language */}
              {Language && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Language</h3>
                  <p className="text-gray-700">{Language}</p>
                </div>
              )}

              {/* Country */}
              {Country && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Country</h3>
                  <p className="text-gray-700">{Country}</p>
                </div>
              )}

              {/* Box Office */}
              {BoxOffice && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Box Office</h3>
                  <p className="text-gray-700">{BoxOffice}</p>
                </div>
              )}

              {/* Production */}
              {Production && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Production</h3>
                  <p className="text-gray-700">{Production}</p>
                </div>
              )}
            </div>

            {/* Ratings */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ratings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* IMDB Rating */}
                {imdbRating && imdbRating !== 'N/A' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl mr-2">⭐</span>
                      <span className="font-semibold text-gray-900">IMDB</span>
                    </div>
                    <div className="text-2xl font-bold text-yellow-600">{imdbRating}/10</div>
                    {imdbVotes && (
                      <div className="text-sm text-gray-600">{imdbVotes} votes</div>
                    )}
                  </div>
                )}

                {/* Other Ratings */}
                {Ratings && Ratings.map((rating, index) => (
                  <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-900 mb-1">{rating.Source}</div>
                    <div className="text-lg font-bold text-gray-700">{rating.Value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards */}
            {Awards && Awards !== 'N/A' && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Awards</h2>
                <p className="text-gray-700">{Awards}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
