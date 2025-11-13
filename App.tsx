
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ResultsGrid from './components/ResultsGrid';
import DetailView from './components/DetailView';
import Spinner from './components/Spinner';
import { Movie } from './types';
import { getMovieRecommendationsFromAI } from './services/aiService';
import { searchMovie } from './services/tmdbService';
import useLocalStorage from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isInitialState, setIsInitialState] = useState(true);
  const [searchHistory, setSearchHistory] = useLocalStorage<string[]>('cinefindai_history', []);

  const handleSearch = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    setIsInitialState(false);
    setMovies([]);

    if (!searchHistory.includes(query)) {
        setSearchHistory([query, ...searchHistory.slice(0, 4)]);
    }

    try {
      const movieTitles = await getMovieRecommendationsFromAI(query);
      
      if (movieTitles.length === 0) {
        throw new Error("The AI couldn't find any recommendations for that. Try being more specific!");
      }

      const searchPromises = movieTitles.map(title => searchMovie(title));
      const searchResults = await Promise.all(searchPromises);

      const uniqueMovies = new Map<number, Movie>();
      searchResults.flat().forEach(movie => {
        if (movie.poster_path) { // Only include movies with posters
            if (!uniqueMovies.has(movie.id)) {
                uniqueMovies.set(movie.id, movie);
            }
        }
      });
      
      const foundMovies = Array.from(uniqueMovies.values());
      if(foundMovies.length === 0) {
        setError("Could not find poster images for the recommended movies. Please try another search.");
      }
      setMovies(foundMovies);

    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [searchHistory, setSearchHistory]);

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetail = () => {
    setSelectedMovie(null);
  };
  
  const handleHistoryClick = (query: string) => {
    handleSearch(query);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans antialiased">
      <main className="container mx-auto py-4 sm:py-8">
        <Header />
        <div className="mt-8 mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {isInitialState && (
          <div className="text-center text-dark-subtle px-4">
             <h2 className="text-2xl font-semibold mb-4 text-white">Welcome to CineFindAi</h2>
            <p className="max-w-2xl mx-auto">Use conversational language to discover your next favorite movie. <br /> Ask for anything, from genres and actors to moods and themes.</p>
             {searchHistory.length > 0 && (
                 <div className="mt-8">
                     <h3 className="text-lg font-semibold text-white mb-3">Recent Searches</h3>
                     <div className="flex flex-wrap justify-center gap-2">
                         {searchHistory.map(term => (
                             <button
                                 key={term}
                                 onClick={() => handleHistoryClick(term)}
                                 className="bg-dark-card px-3 py-1 rounded-full text-sm hover:bg-brand-orange hover:text-white transition-colors"
                             >
                                 {term}
                             </button>
                         ))}
                     </div>
                 </div>
             )}
          </div>
        )}

        {isLoading && <Spinner />}
        
        {error && (
            <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg max-w-2xl mx-auto">
                <p><strong>Oops!</strong> {error}</p>
            </div>
        )}

        {!isInitialState && !isLoading && movies.length > 0 && (
          <ResultsGrid movies={movies} title="AI Recommendations" onMovieSelect={handleSelectMovie} />
        )}

        {selectedMovie && <DetailView movie={selectedMovie} onClose={handleCloseDetail} />}
      </main>
      <footer className="text-center p-4 text-xs text-dark-subtle">
        <p>Powered by Gemini and The Movie Database (TMDb). For educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
