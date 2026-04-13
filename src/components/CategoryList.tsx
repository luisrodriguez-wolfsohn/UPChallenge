import { Monitor, Shirt, Home, Dumbbell, BookOpen, Sparkles } from "lucide-react";

const categories = [
  { name: "Electrónica", icon: Monitor },
  { name: "Ropa", icon: Shirt },
  { name: "Hogar", icon: Home },
  { name: "Deportes", icon: Dumbbell },
  { name: "Libros", icon: BookOpen },
  { name: "Belleza", icon: Sparkles },
];

const CategoryList = () => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
      {categories.map((cat) => (
        <button
          key={cat.name}
          className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md transition-all group"
        >
          <cat.icon className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-foreground">{cat.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryList;
