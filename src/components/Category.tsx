import type { Category } from "@/types";

type CategoryProps = {
  categories: Category[];
  onSelect: (category: Category) => void;
};

const cardColors = [
  "bg-[#FF6B6B]", // Red
  "bg-[#4ECDC4]", // Cyan
  "bg-[#FFE66D]", // Yellow
  "bg-[#A8E6CF]", // Mint
  "bg-[#FF8B94]", // Pink
  "bg-[#C7CEEA]", // Lavender
  "bg-[#FFDFD3]", // Peach
  "bg-[#B4E7CE]", // Sea green
  "bg-[#FFB6B9]", // Light pink
  "bg-[#A7D7C5]", // Sage
];

export default function CategoryList({ categories, onSelect }: CategoryProps) {
  if (!categories.length) {
    return (
      <p className="text-sm text-muted-foreground">No categories available.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat, index) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat)}
          className={`neubrutalism-border neubrutalism-shadow ${
            cardColors[index % cardColors.length]
          } cursor-pointer p-6 text-left transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:translate-x-[4px] active:translate-y-[4px]`}
        >
          <h3 className="text-lg font-black uppercase tracking-tight text-black">
            {cat.name}
          </h3>
        </button>
      ))}
    </div>
  );
}
