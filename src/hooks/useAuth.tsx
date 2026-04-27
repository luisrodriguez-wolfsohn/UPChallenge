import { useEffect, useState } from "react";
import { supabase } from "../integrations/supabase/client";

export type UserProfile = {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
};

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email!,
          first_name: data.user.user_metadata?.first_name,
          last_name: data.user.user_metadata?.last_name,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    };
    getUser();
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      getUser();
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return { user, loading };
}
