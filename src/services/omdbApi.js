/**
 * OMDB API Service
 * Handles all API calls to the OMDB API for movie data
 */

const API_KEY = '719a9091'; // Replace with your actual OMDB API key
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Fetches movie search results from OMDB API
 * @param {string} query - Search query (movie title or keywords)
 * @param {string} type - Type filter (movie, series, episode)
 * @param {number} page - Page number for pagination
 * @returns {Promise<Object>} Search results object
 */
export const searchMovies = async (query, type = '', page = 1) => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: query,
      page: page.toString(),
      ...(type && { type })
    });

    const response = await fetch(`${BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'No results found');
    }

    return data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

/**
 * Fetches detailed movie information by IMDB ID
 * @param {string} imdbId - IMDB ID of the movie
 * @returns {Promise<Object>} Detailed movie information
 */
export const getMovieDetails = async (imdbId) => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      i: imdbId,
      plot: 'full'
    });

    const response = await fetch(`${BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie not found');
    }

    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

/**
 * Fetches movie details by title
 * @param {string} title - Movie title
 * @param {string} year - Release year (optional)
 * @returns {Promise<Object>} Detailed movie information
 */
export const getMovieByTitle = async (title, year = '') => {
  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      t: title,
      plot: 'full',
      ...(year && { y: year })
    });

    const response = await fetch(`${BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie not found');
    }

    return data;
  } catch (error) {
    console.error('Error fetching movie by title:', error);
    throw error;
  }
};
