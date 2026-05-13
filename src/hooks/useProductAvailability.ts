import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isWithinInterval } from "date-fns";

export interface ProductAvailability {
  product_id: string;
  available_dates: Date[];
  booked_dates: Date[];
  is_available_in_range: (startDate: Date, endDate: Date) => boolean;
}

export function useProductAvailability(productId: string) {
  const [availability, setAvailability] = useState<ProductAvailability | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const { data } = await supabase
          .from("product_availability")
          .select("start_date, end_date, status")
          .eq("product_id", productId);

        if (data && data.length > 0) {
          const available_dates: Date[] = [];
          const booked_dates: Date[] = [];

          data.forEach((avail: any) => {
            const start = new Date(avail.start_date);
            const end = new Date(avail.end_date);
            let current = new Date(start);

            while (current <= end) {
              const date = new Date(current);
              if (avail.status === "available") {
                available_dates.push(date);
              } else if (avail.status === "booked") {
                booked_dates.push(date);
              }
              current.setDate(current.getDate() + 1);
            }
          });

          setAvailability({
            product_id: productId,
            available_dates,
            booked_dates,
            is_available_in_range: (startDate: Date, endDate: Date) => {
              // Check if entire range is available
              let current = new Date(startDate);
              while (current <= endDate) {
                const isBooked = booked_dates.some(
                  (d) =>
                    d.toDateString() === current.toDateString()
                );
                if (isBooked) return false;
                current.setDate(current.getDate() + 1);
              }
              return true;
            },
          });
        }
      } catch (err) {
        console.error("Error fetching availability:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, [productId]);

  return { availability, loading };
}
