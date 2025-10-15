import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/omdbApi';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import Pagination from '../components/Pagination';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * SearchPage Component
 * Main search interface with search bar, filters, results grid, and pagination
 */
const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const navigate = useNavigate();

  /**
   * Handles search form submission
   * @param {string} query - Search query
   * @param {string} type - Type filter
   */
  const handleSearch = async (query, type = '') => {
    if (!query.trim()) {
      setError('Please enter a search term');
      return;
    }

    setSearchQuery(query);
    setSelectedType(type);
    setCurrentPage(1);
    setError('');
    setLoading(true);
    setHasSearched(true);

    try {
      const data = await searchMovies(query, type, 1);
      setSearchResults(data.Search || []);
      setTotalResults(parseInt(data.totalResults) || 0);
      setTotalPages(Math.ceil((parseInt(data.totalResults) || 0) / 10));
    } catch (err) {
      setError(err.message);
      setSearchResults([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles page change for pagination
   * @param {number} page - Page number
   */
  const handlePageChange = async (page) => {
    setCurrentPage(page);
    setLoading(true);
    setError('');

    try {
      const data = await searchMovies(searchQuery, selectedType, page);
      setSearchResults(data.Search || []);
    } catch (err) {
      setError(err.message);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles movie card click to navigate to details page
   * @param {string} imdbId - IMDB ID of the movie
   */
  const handleMovieClick = (imdbId) => {
    navigate(`/movie/${imdbId}`);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Search Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Find Your Favorite Movies & TV Shows
        </h1>
        
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <SearchBar onSearch={handleSearch} />
          <FilterDropdown 
            selectedType={selectedType} 
            onTypeChange={setSelectedType}
          />
        </div>
      </div>

      {/* Results Section */}
      {loading && <LoadingSpinner />}
      
      {error && <ErrorMessage message={error} />}

      {hasSearched && !loading && !error && searchResults.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            No movies found for "{searchQuery}"
            {selectedType && ` in ${selectedType}`}
          </div>
          <p className="text-gray-400 mt-2">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}

      {hasSearched && !loading && !error && searchResults.length > 0 && (
        <>
          {/* Results Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Search Results
              {totalResults > 0 && (
                <span className="text-gray-600 font-normal ml-2">
                  ({totalResults.toLocaleString()} results found)
                </span>
              )}
            </h2>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
            {searchResults.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={() => handleMovieClick(movie.imdbID)}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}

      {/* Welcome Message */}
      {!hasSearched && !loading && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎬</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Welcome to Movie Search
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Search for your favorite movies and TV shows. Use the search bar above to get started!
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
