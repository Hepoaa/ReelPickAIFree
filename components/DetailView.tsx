
import React, { useState, useEffect } from 'react';
import { Movie, MovieDetails } from '../types';
import { getMovieDetails, getSimilarMovies, getRecommendedMovies, IMAGE_BASE_URL, getFallbackPosterUrl } from '../services/tmdbService';
import { CloseIcon } from './icons/CloseIcon';
import ResultsGrid from './ResultsGrid';
import Spinner from './Spinner';

interface DetailViewProps {
  movie: Movie;
  onClose: () => void;
}

const DetailView: React.FC<DetailViewProps> = ({ movie, onClose }) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [recommended, setRecommended] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      try {
        const [detailsData, similarData, recommendedData] = await Promise.all([
          getMovieDetails(movie.id),
          getSimilarMovies(movie.id),
          getRecommendedMovies(movie.id),
        ]);
        setDetails(detailsData);
        setSimilar(similarData);
        setRecommended(recommendedData);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [movie.id]);

  const handleMovieSelect = (selectedMovie: Movie) => {
     onClose(); // Close current modal
     // A better solution would involve a global state manager to open a new modal,
     // but for this scope, we just close and let the user re-open.
  };

  const posterUrl = details?.poster_path
    ? `${IMAGE_BASE_URL}${details.poster_path}`
    : movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : getFallbackPosterUrl();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-start p-4 overflow-y-auto" onClick={onClose}>
      <div 
        className="bg-dark-card w-full max-w-4xl rounded-lg my-8 relative animate-fade-in-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 text-dark-subtle hover:text-white z-10 p-2 bg-black/50 rounded-full" aria-label="Close">
          <CloseIcon className="w-6 h-6" />
        </button>

        {isLoading ? (
          <div className="h-96 flex items-center justify-center">
            <Spinner />
          </div>
        ) : details && (
          <div>
            <div className="relative">
              <img src={posterUrl} alt={`Poster for ${details.title}`} className="w-full h-48 md:h-72 object-cover object-top opacity-30"/>
              <div className="absolute inset-0 bg-gradient-to-t from-dark-card to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 md:p-8">
                 <h1 className="text-3xl md:text-5xl font-bold text-white">{details.title}</h1>
                 <div className="flex items-center space-x-4 mt-2 text-dark-subtle text-sm">
                    <span>{details.release_date.split('-')[0]}</span>
                    <span>•</span>
                    <span>{details.genres.map(g => g.name).join(', ')}</span>
                    {details.runtime && <><span>•</span><span>{`${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`}</span></>}
                 </div>
              </div>
            </div>

            <div className="p-4 md:p-8 space-y-8">
                <p className="text-dark-text leading-relaxed">{details.overview}</p>

                <ResultsGrid 
                    movies={recommended.slice(0, 6)} 
                    title="Recommendations" 
                    onMovieSelect={handleMovieSelect}
                />
                
                <ResultsGrid 
                    movies={similar.slice(0, 6)} 
                    title="Similar Movies" 
                    onMovieSelect={handleMovieSelect}
                />
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default DetailView;
