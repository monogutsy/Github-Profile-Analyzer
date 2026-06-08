import React, { useState, useEffect, useTransition, useRef } from 'react';
import { Search, Loader2, X } from 'lucide-react';

interface SearchInputProps {
  initialValue?: string;
  onSearch: (username: string) => void;
  placeholder?: string;
  className?: string;
  isLoading?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  initialValue = '',
  onSearch,
  placeholder = 'Search for a GitHub username…',
  className = '',
  isLoading = false,
}) => {
  const [value, setValue] = useState(initialValue);
  const [, startTransition] = useTransition();
  const onSearchRef = useRef(onSearch);


  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);


  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);


  useEffect(() => {
    if (!value.trim() || value.trim() === initialValue) return;

    const timer = setTimeout(() => {
      startTransition(() => {
        onSearchRef.current(value.trim());
      });
    }, 600);

    return () => clearTimeout(timer);
  }, [value, initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  };

  const handleClear = () => {
    setValue('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex items-center w-full ${className}`}
      role="search"
    >
      <div className="absolute left-4 flex items-center justify-center w-5 h-5 pointer-events-none text-slate-400 dark:text-slate-500 transition-colors duration-200">
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin text-blue-500 dark:text-blue-400" aria-hidden="true" />
        ) : (
          <Search className="w-5 h-5" aria-hidden="true" />
        )}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Search GitHub username"
        aria-busy={isLoading}
        autoComplete="off"
        className="
          w-full
          pl-12
          pr-20
          py-3
          bg-white
          dark:bg-slate-800
          text-slate-900
          dark:text-slate-100
          placeholder-slate-400
          dark:placeholder-slate-500
          rounded-xl
          border
          border-slate-200
          dark:border-slate-700
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500/20
          focus:border-blue-500
          dark:focus:border-blue-400
          dark:focus:ring-blue-400/20
          shadow-sm
          hover:border-slate-300
          dark:hover:border-slate-600
          transition-all
          duration-200
          text-sm
          sm:text-base
          min-h-[44px]
        "
      />

      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="
          absolute right-2
          px-3 sm:px-4
          py-2
          bg-blue-600
          hover:bg-blue-700
          active:bg-blue-800
          disabled:bg-slate-300
          dark:disabled:bg-slate-700
          disabled:text-slate-500
          text-white
          text-sm
          font-medium
          rounded-lg
          transition-all
          duration-200
          hover:shadow-sm
          disabled:cursor-not-allowed
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:ring-offset-2
          dark:focus:ring-offset-slate-900
          min-h-[36px]
          min-w-[44px]
        "
        aria-label={isLoading ? 'Searching…' : 'Search'}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          <span className="hidden sm:inline">Search</span>
        )}
      </button>

      {value && !isLoading && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-12 sm:right-14 p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400 transition-colors duration-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {isLoading && (
        <span id="search-loading" className="sr-only">
          Searching for GitHub user
        </span>
      )}
    </form>
  );
};