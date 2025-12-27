import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type SearchbarProps = {
  placeholder?: string;
  debounceMs?: number;
  defaultValue?: string;
  onDebouncedChange: (value: string) => void;
  className?: string;
};

export default function Searchbar({
  placeholder = "Search...",
  debounceMs = 300,
  defaultValue = "",
  onDebouncedChange,
  className = "",
}: SearchbarProps) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    const t = setTimeout(() => {
      onDebouncedChange(value.trim());
    }, debounceMs);

    return () => clearTimeout(t);
  }, [value, debounceMs, onDebouncedChange]);

  return (
    <div className={`relative w-full ${className}`}>
      {/* 🔍 icon */}
      <Search
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2
                   h-4 w-4 text-gray-400"
      />

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="
          w-full h-10 rounded-md border border-gray-300 bg-white
          pl-9 pr-3 text-sm text-gray-900 outline-none
          placeholder:text-gray-400
          focus:border-blue-500 focus:ring-2 focus:ring-blue-200
        "
      />
    </div>
  );
}
