
import React from 'react';
import { Movie } from '../types';
import { IMAGE_BASE_URL, getFallbackPosterUrl } from '../services/tmdbService';

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelect }) => {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : getFallbackPosterUrl();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = getFallbackPosterUrl();
  };

  return (
    <div 
      className="bg-dark-card rounded-lg overflow-hidden group cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-brand-orange/20"
      onClick={() => onSelect(movie)}
    >
      <img
        src={posterUrl}
        alt={`Poster for ${movie.title}`}
        className="w-full h-auto object-cover"
        onError={handleImageError}
        loading="lazy"
      />
      <div className="p-3">
        <h3 className="text-white font-semibold truncate group-hover:text-brand-orange transition-colors">
          {movie.title}
        </h3>
      </div>
    </div>
  );
};

export default MovieCard;
