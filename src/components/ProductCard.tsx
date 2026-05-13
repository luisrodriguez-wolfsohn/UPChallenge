import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
}

const ProductCard = ({ id, name, description, imageUrl }: ProductCardProps) => {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast({
        title: "Autenticación requerida",
        description: "Debes iniciar sesión para marcar como favorito",
        variant: "destructive",
      });
      return;
    }

    await toggleFavorite(id);
    const isFav = isFavorite(id);
    toast({
      title: isFav ? "Removido de favoritos" : "Agregado a favoritos",
      description: name,
    });
  };

  return (
    <Link
      to={`/product/${id}`}
      className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 relative"
    >
      <div className="aspect-square bg-muted overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Sin imagen
          </div>
        )}

        {/* Favorite Button */}
        {user && (
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white shadow-md transition-all opacity-0 group-hover:opacity-100"
            aria-label="Marcar como favorito"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isFavorite(id)
                  ? "fill-red-500 text-red-500"
                  : "text-gray-600 hover:text-red-500"
              }`}
            />
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground truncate">{name}</h3>
        {description && (
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
