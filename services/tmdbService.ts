
import { Movie, MovieDetails } from '../types';

const TMDB_API_KEY = process.env.TMDB_API_KEY; 
const API_BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const fetchFromTmdb = async <T,>(endpoint: string): Promise<T> => {
  if (!TMDB_API_KEY) {
    throw new Error("TMDb API key is not configured. Please set TMDB_API_KEY environment variable.");
  }
  const url = `${API_BASE_URL}${endpoint}?api_key=${TMDB_API_KEY}&language=en-US`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`TMDb API request failed: ${response.statusText}`);
  }
  return response.json();
};

export const searchMovie = async (query: string): Promise<Movie[]> => {
  const data = await fetchFromTmdb<{ results: Movie[] }>(`/search/movie&query=${encodeURIComponent(query)}`);
  return data.results;
};

export const getMovieDetails = async (movieId: number): Promise<MovieDetails> => {
  return fetchFromTmdb<MovieDetails>(`/movie/${movieId}`);
};

export const getSimilarMovies = async (movieId: number): Promise<Movie[]> => {
  const data = await fetchFromTmdb<{ results: Movie[] }>(`/movie/${movieId}/similar`);
  return data.results;
};

export const getRecommendedMovies = async (movieId: number): Promise<Movie[]> => {
    const data = await fetchFromTmdb<{ results: Movie[] }>(`/movie/${movieId}/recommendations`);
    return data.results;
};

export const getFallbackPosterUrl = () => {
  return 'https://picsum.photos/500/750?grayscale';
};
