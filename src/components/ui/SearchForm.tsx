import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { IconClose, IconSearch } from "@/components/ui/Icons";

interface SearchFormProps {
  className?: string;
  onSearch?: () => void;
}

function SearchForm({ className = "", onSearch }: SearchFormProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    onSearch?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`flex h-14 w-full items-center gap-1 rounded-full border border-gray-300 bg-white py-1.5 pl-5 pr-1.5 text-left shadow-sm transition-all duration-200 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10 ${className}`}
    >
      <IconSearch className="h-5 w-5 shrink-0 text-gray-400" />
      <label htmlFor={inputId} className="sr-only">
        Rechercher un produit
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Rechercher un produit, une marque..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="search-input h-full min-w-0 flex-1 border-none bg-transparent px-2 text-base text-gray-800 placeholder:text-gray-500 sm:text-sm"
      />
      {query && (
        <button
          type="button"
          aria-label="Effacer la recherche"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900 active:scale-95"
        >
          <IconClose className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        className="btn-pill btn-pill-primary h-11 shrink-0 px-4 transition-all duration-200 active:scale-95 sm:px-6"
      >
        Rechercher
      </button>
    </form>
  );
}

export default SearchForm;
