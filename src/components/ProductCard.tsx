import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
}

const ProductCard = ({ id, name, description, imageUrl }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${id}`}
      className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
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
