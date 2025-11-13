
import React, { useState } from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  const placeholderPrompts = [
    "80s sci-fi that isn't Blade Runner",
    "Movies with a dark, neo-noir look",
    "Something like Harry Potter but for adults",
    "A cozy autumn-themed romance movie",
  ];

  const [placeholder, setPlaceholder] = useState(placeholderPrompts[0]);
  
  React.useEffect(() => {
    const interval = setInterval(() => {
        setPlaceholder(prev => {
            const currentIndex = placeholderPrompts.indexOf(prev);
            const nextIndex = (currentIndex + 1) % placeholderPrompts.length;
            return placeholderPrompts[nextIndex];
        });
    }, 4000);
    return () => clearInterval(interval);
  }, []);


  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto px-4">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`e.g., "${placeholder}"`}
          className="w-full p-4 pl-6 pr-16 text-md text-dark-text bg-dark-card border-2 border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-brand-orange text-white p-3 rounded-full hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-card focus:ring-brand-orange disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
          disabled={isLoading}
          aria-label="Search"
        >
          <SearchIcon className="h-6 w-6" />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
