import React from 'react';

/**
 * MovieCard Component
 * Displays movie information in a card format
 */
const MovieCard = ({ movie, onClick }) => {
  const {
    Title,
    Year,
    Poster,
    Type,
    imdbID
  } = movie;

  /**
   * Handles card click to navigate to movie details
   */
  const handleClick = () => {
    onClick(imdbID);
  };

  /**
   * Handles poster image error by showing a placeholder
   * @param {Event} e - Image error event
   */
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMjAwTDEyMCAyMzBIMTgwTDE1MCAyMDBaIiBmaWxsPSIjOUI5QjlCIi8+CjxwYXRoIGQ9Ik0xNTAgMjUwTDEyMCAyODBIMTgwTDE1MCAyNTBaIiBmaWxsPSIjOUI5QjlCIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QjlCIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden group"
    >
      {/* Poster Image */}
      <div className="aspect-[2/3] bg-gray-200 overflow-hidden">
        <img
          src={Poster !== 'N/A' ? Poster : undefined}
          alt={Title}
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {Title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>{Year}</span>
          <span className="capitalize bg-gray-100 px-2 py-1 rounded text-xs">
            {Type}
          </span>
        </div>

        <div className="text-xs text-gray-500">
          Click to view details
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
