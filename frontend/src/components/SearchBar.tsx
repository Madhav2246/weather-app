import React from "react";
import { Search } from "lucide-react";

interface Props {
  city: string;
  setCity: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ city, setCity, onSearch }: Props) {
  return (
    <div className="w-full max-w-3xl mx-auto mt-6 mb-6">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder="Search for a city..."
          className="
            w-full px-6 py-4 pr-14
            rounded-full
            bg-white/90 text-black
            shadow-[0_8px_32px_rgba(0,0,0,0.3)]
            focus:ring-4 focus:ring-purple-400/40 
            transition-all text-lg
          "
        />

        <button
          onClick={onSearch}
          className="
            absolute right-2 top-1/2 -translate-y-1/2
            bg-gradient-to-br from-purple-500 to-blue-500
            hover:from-blue-500 hover:to-purple-500
            text-white p-3 rounded-full
            shadow-lg hover:scale-110 transition-all
          "
        >
          <Search size={20} />
        </button>
      </div>
    </div>
  );
}
