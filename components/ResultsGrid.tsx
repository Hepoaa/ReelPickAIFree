
import React from 'react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface ResultsGridProps {
  movies: Movie[];
  title: string;
  onMovieSelect: (movie: Movie) => void;
}

const ResultsGrid: React.FC<ResultsGridProps> = ({ movies, title, onMovieSelect }) => {
  if (movies.length === 0) {
    return null;
  }
  
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onMovieSelect} />
        ))}
      </div>
    </div>
  );
};

export default ResultsGrid;
