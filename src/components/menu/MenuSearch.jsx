import { Search } from "lucide-react";

function MenuSearch({ value, onChange }) {
  return (
    <label className="focus-within:outline-orange-600 relative block rounded-full bg-white shadow-sm ring-1 ring-orange-100 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2">
      <Search
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500"
        size={19}
      />
      <span className="sr-only">Cari menu</span>
      <input
        className="h-12 w-full rounded-full bg-transparent pl-11 pr-4 text-base text-stone-950 outline-none placeholder:text-stone-500"
        placeholder="Cari menu favorit..."
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default MenuSearch;
