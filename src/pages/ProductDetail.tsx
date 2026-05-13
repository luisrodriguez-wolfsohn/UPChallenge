import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import { ProductFeaturesBlock } from "@/components/ProductFeaturesBlock";
import { ProductAvailabilityBlock } from "@/components/ProductAvailabilityBlock";
import { supabase } from "@/integrations/supabase/client";

interface Product {
  id: string;
  name: string;
  description: string | null;
  images: string[];
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await supabase
        .from("products")
        .select("id, name, description, product_images(image_url, position)")
        .eq("id", id!)
        .single();

      if (data) {
        setProduct({
          id: data.id,
          name: data.name,
          description: data.description,
          images: (data.product_images as any[])
            ?.sort((a: any, b: any) => a.position - b.position)
            .map((img: any) => img.image_url) || [],
        });
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Cargando...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Producto no encontrado.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Product Header */}
      <header className="w-full bg-header text-header-foreground shadow-lg">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <h1 className="text-lg font-bold truncate">{product.name}</h1>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-header-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm">Volver</span>
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {product.images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {product.images.map((url, i) => (
              <img
                key={i}
                src={url}
                alt={`${product.name} - imagen ${i + 1}`}
                loading="lazy"
                className="w-full rounded-xl object-cover aspect-square bg-muted"
              />
            ))}
          </div>
        )}

        {product.description && (
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-foreground mb-3">Descripción</h2>
            <p className="text-foreground leading-relaxed whitespace-pre-line">{product.description}</p>
          </div>
        )}

        {/* Bloque de características */}
        <ProductFeaturesBlock productId={product.id} />

        {/* Bloque de disponibilidad */}
        <ProductAvailabilityBlock productId={product.id} />
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
