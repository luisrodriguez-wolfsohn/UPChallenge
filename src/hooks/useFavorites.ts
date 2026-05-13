import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Load user's favorites
  useEffect(() => {
    const loadFavorites = async () => {
      if (!user?.id) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("user_favorites")
        .select("product_id")
        .eq("user_id", user.id);

      if (data) {
        setFavorites(data.map((f: any) => f.product_id));
      }
      setLoading(false);
    };

    loadFavorites();
  }, [user?.id]);

  const toggleFavorite = async (productId: string) => {
    if (!user?.id) {
      // Should show a toast or redirect to login
      return;
    }

    const isFavorited = favorites.includes(productId);

    if (isFavorited) {
      // Remove from favorites
      const { error } = await supabase
        .from("user_favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("product_id", productId);

      if (!error) {
        setFavorites(favorites.filter((id) => id !== productId));
      }
    } else {
      // Add to favorites
      const { error } = await supabase.from("user_favorites").insert({
        user_id: user.id,
        product_id: productId,
      });

      if (!error) {
        setFavorites([...favorites, productId]);
      }
    }
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  return { favorites, loading, toggleFavorite, isFavorite };
}
