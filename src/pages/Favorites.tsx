import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { toast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
}

const Favorites = () => {
  const { user, loading: authLoading } = useAuth();
  const { favorites } = useFavorites();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if not authenticated
    if (!authLoading && !user) {
      navigate("/login");
      return;
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      if (!user?.id || favorites.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("products")
        .select("id, name, description, product_images(image_url)")
        .in("id", favorites);

      if (data) {
        const mapped = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          image_url: p.product_images?.[0]?.image_url || null,
        }));
        setProducts(mapped);
      }
      setLoading(false);
    };

    fetchFavoriteProducts();
  }, [user?.id, favorites]);

  const handleRemoveFavorite = async (productId: string) => {
    if (!user?.id) return;

    const { error } = await supabase
      .from("user_favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("product_id", productId);

    if (!error) {
      setProducts(products.filter((p) => p.id !== productId));
      toast({
        title: "Eliminado de favoritos",
        description: "El producto ha sido removido de tu lista",
      });
    }
  };

  if (authLoading || loading) {
    return (
      <Layout>
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-muted-foreground">Cargando favoritos...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <header className="w-full bg-header text-header-foreground shadow-lg sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <h1 className="text-lg font-bold">Mis Favoritos</h1>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-header-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm">Volver</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">
              {favorites.length === 0
                ? "Aún no tienes productos marcados como favoritos"
                : "Cargando tus favoritos..."}
            </p>
            <Button onClick={() => navigate("/")} variant="outline">
              Volver al inicio
            </Button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <p className="text-muted-foreground">
                Tienes {products.length} producto{products.length !== 1 ? "s" : ""} en favoritos
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <div key={product.id} className="relative">
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    description={product.description}
                    imageUrl={product.image_url}
                  />
                  <button
                    onClick={() => handleRemoveFavorite(product.id)}
                    className="absolute bottom-4 right-4 p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors text-red-600 hover:text-red-700"
                    aria-label="Eliminar de favoritos"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </Layout>
  );
};

export default Favorites;
