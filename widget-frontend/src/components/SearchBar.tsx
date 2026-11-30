import "./SearchBar.css";
import { SearchIcon } from "../icons";

interface SearchBarProps {
  placeholder?: string;
  contextLabel?: string | null;
  className?: string;
  value?: string;
  onSearch?: (value: string) => void;
}

export function SearchBar({
  placeholder = "Search...",
  contextLabel,
  className = "",
  value,
  onSearch,
}: SearchBarProps) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}
    >
      <div className="search-bar-box flex h-12 flex-1 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 shadow-xs hover:border-slate-300">
        <span
          className="inline-flex shrink-0 text-slate-400"
          aria-hidden="true"
        >
          <SearchIcon size={17} />
        </span>

        <input
          type="text"
          className="h-full w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          placeholder={placeholder}
          aria-label={placeholder}
          value={value}
          onChange={(e) => onSearch?.(e.target.value)}
        />
      </div>

      {contextLabel && (
        <div className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 px-4 text-sm font-semibold text-blue-700 whitespace-nowrap">
          {contextLabel}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
