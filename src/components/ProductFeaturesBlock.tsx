import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Feature {
  id: string;
  name: string;
  icon: string | null;
}

export function ProductFeaturesBlock({ productId }: { productId: string }) {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatures = async () => {
      const { data } = await supabase
        .from("product_features")
        .select("feature_id, features(id, name, icon)")
        .eq("product_id", productId);
      if (data) {
        setFeatures(data.map((pf: any) => pf.features));
      }
      setLoading(false);
    };
    fetchFeatures();
  }, [productId]);

  if (loading) return <p className="text-muted-foreground">Cargando características...</p>;
  if (!features.length) return null;

  return (
    <section className="max-w-2xl mt-8">
      <h2 className="text-xl font-bold mb-3">Características</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {features.map(f => (
          <div key={f.id} className="flex items-center gap-2 p-2 rounded bg-muted">
            <span className="text-2xl">{f.icon}</span>
            <span className="font-medium text-foreground">{f.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
