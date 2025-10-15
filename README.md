# 🎬 Movie Search App

A full-featured movie search web application built with React, React Router, and Tailwind CSS that integrates with the OMDB API to provide comprehensive movie and TV show information.

## ✨ Features

- **🔍 Advanced Search**: Search for movies, TV shows, and episodes by title or keywords
- **🎯 Smart Filtering**: Filter results by type (movie, series, episode) using OMDB API parameters
- **📱 Responsive Design**: Beautiful, modern UI that works on all devices
- **📄 Pagination**: Navigate through large search results with ease
- **🎭 Detailed Movie Pages**: Comprehensive movie information including:
  - High-quality posters
  - Plot summaries
  - Cast and crew information
  - Ratings from multiple sources (IMDB, Rotten Tomatoes, etc.)
  - Release information
  - Awards and box office data
- **⚡ Fast Performance**: Optimized API calls and efficient state management
- **🛡️ Error Handling**: User-friendly error messages and loading states
- **🧭 Navigation**: Seamless routing between search and detail pages

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **React Router 6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **OMDB API** - Movie database API
- **JavaScript ES6+** - Modern JavaScript features

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- OMDB API key (free at [omdbapi.com](https://www.omdbapi.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-search-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get your OMDB API key**
   - Visit [omdbapi.com](https://www.omdbapi.com/)
   - Sign up for a free account
   - Get your API key

4. **Configure the API key**
   - Open `src/services/omdbApi.js`
   - Replace `YOUR_API_KEY_HERE` with your actual API key:
   ```javascript
   const API_KEY = 'your-actual-api-key-here';
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Start searching for movies!

## 📁 Project Structure

```
movie-search-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── SearchBar.js
│   │   ├── FilterDropdown.js
│   │   ├── MovieCard.js
│   │   ├── Pagination.js
│   │   ├── ErrorMessage.js
│   │   └── LoadingSpinner.js
│   ├── pages/
│   │   ├── SearchPage.js
│   │   └── MovieDetailsPage.js
│   ├── services/
│   │   └── omdbApi.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎯 How It Works

### Search Functionality
1. **Search Input**: Users enter movie titles or keywords in the search bar
2. **Type Filtering**: Optional dropdown to filter by content type (movie, series, episode)
3. **API Integration**: Searches are sent to the OMDB API with proper parameters
4. **Results Display**: Movies are displayed in a responsive grid with posters and basic info
5. **Pagination**: Large result sets are paginated for better performance

### Movie Details
1. **Navigation**: Click any movie card to view detailed information
2. **Comprehensive Data**: Full movie details including plot, cast, ratings, and more
3. **Multiple Ratings**: Displays ratings from IMDB and other sources
4. **Responsive Layout**: Details page adapts to different screen sizes

### Error Handling
- **API Errors**: Graceful handling of API failures with user-friendly messages
- **No Results**: Clear messaging when no movies are found
- **Loading States**: Visual feedback during API calls
- **Retry Functionality**: Easy retry options for failed requests

## 🔧 API Integration

The app uses the OMDB API with the following endpoints:

- **Search**: `https://www.omdbapi.com/?apikey=YOUR_KEY&s=query&type=type&page=page`
- **Details**: `https://www.omdbapi.com/?apikey=YOUR_KEY&i=imdbID&plot=full`

### API Features Used
- Search by title/keywords
- Type filtering (movie, series, episode)
- Pagination support
- Detailed movie information
- Full plot summaries
- Multiple rating sources

## 🎨 Styling

The app uses Tailwind CSS for styling with:
- **Responsive Design**: Mobile-first approach
- **Modern UI**: Clean, professional appearance
- **Hover Effects**: Interactive elements with smooth transitions
- **Color Scheme**: Primary blue theme with gray accents
- **Typography**: Clear, readable fonts
- **Spacing**: Consistent spacing using Tailwind utilities

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure environment variables if needed

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically build and deploy
3. Add your OMDB API key as an environment variable

## 🔒 Environment Variables

For production deployment, consider using environment variables:

1. Create a `.env` file:
   ```
   REACT_APP_OMDB_API_KEY=your-api-key-here
   ```

2. Update `src/services/omdbApi.js`:
   ```javascript
   const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OMDB API](https://www.omdbapi.com/) for providing comprehensive movie data
- [React](https://reactjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React Router](https://reactrouter.com/) for client-side routing

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

---

**Happy Movie Searching! 🍿**
