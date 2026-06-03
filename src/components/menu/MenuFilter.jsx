import { cn } from "../../utils/cn.js";

function MenuFilter({ categories, activeCategory, onChange }) {
  return (
    <div
      aria-label="Filter kategori menu"
      className="flex gap-2 overflow-x-auto pb-2"
      role="tablist"
    >
      {categories.map((category) => {
        const active = category === activeCategory;

        return (
          <button
            key={category}
            aria-selected={active}
            className={cn(
              "focus-ring min-h-10 shrink-0 rounded-full px-4 text-sm font-bold transition",
              active
                ? "bg-stone-950 text-white"
                : "bg-white text-stone-700 ring-1 ring-orange-100 hover:bg-orange-100 hover:text-orange-800",
            )}
            role="tab"
            type="button"
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default MenuFilter;
