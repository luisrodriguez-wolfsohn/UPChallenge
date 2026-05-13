import { useEffect, useState } from "react";
import { Calendar, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { supabase } from "@/integrations/supabase/client";
import { isBetween, isWithinInterval, startOfDay, endOfDay } from "date-fns";
import { es } from "date-fns/locale";

interface ProductAvailabilityBlockProps {
  productId: string;
}

interface Availability {
  start_date: string;
  end_date: string;
  status: string;
}

export const ProductAvailabilityBlock = ({ productId }: ProductAvailabilityBlockProps) => {
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const { data, error: dbError } = await supabase
          .from("product_availability")
          .select("start_date, end_date, status")
          .eq("product_id", productId);

        if (dbError) throw dbError;

        setAvailability(data || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching availability:", err);
        setError("No se pudo obtener la información de disponibilidad. Intenta nuevamente más tarde.");
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, [productId]);

  const isDateBooked = (date: Date): boolean => {
    return availability.some((avail) => {
      const start = new Date(avail.start_date);
      const end = new Date(avail.end_date);
      return isWithinInterval(date, { start, end });
    });
  };

  const isDateAvailable = (date: Date): boolean => {
    return availability.some(
      (avail) =>
        avail.status === "available" &&
        isWithinInterval(date, {
          start: new Date(avail.start_date),
          end: new Date(avail.end_date),
        })
    );
  };

  const getBookedDates = (): Date[] => {
    return availability
      .filter((avail) => avail.status === "booked")
      .flatMap((avail) => {
        const dates: Date[] = [];
        const start = new Date(avail.start_date);
        const end = new Date(avail.end_date);
        let current = new Date(start);

        while (current <= end) {
          dates.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }
        return dates;
      });
  };

  if (loading) {
    return (
      <Card className="p-6 mt-8">
        <p className="text-muted-foreground">Cargando disponibilidad...</p>
      </Card>
    );
  }

  return (
    <Card className="p-6 mt-8">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">Disponibilidad</h3>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            Reintentar
          </Button>
        </Alert>
      )}

      {!error && availability.length === 0 ? (
        <p className="text-muted-foreground text-center py-6">
          No hay información de disponibilidad registrada para este producto
        </p>
      ) : (
        <div className="space-y-6">
          {/* Calendar Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Start Date Calendar */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Fecha de Inicio
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left">
                    <Calendar className="mr-2 h-4 w-4" />
                    {selectedStartDate
                      ? selectedStartDate.toLocaleDateString("es-ES")
                      : "Seleccionar fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={selectedStartDate || undefined}
                    onSelect={setSelectedStartDate}
                    disabled={(date) => {
                      const dateStr = date.toISOString().split("T")[0];
                      return isDateBooked(date);
                    }}
                    locale={es}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* End Date Calendar */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Fecha de Fin
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left">
                    <Calendar className="mr-2 h-4 w-4" />
                    {selectedEndDate
                      ? selectedEndDate.toLocaleDateString("es-ES")
                      : "Seleccionar fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={selectedEndDate || undefined}
                    onSelect={setSelectedEndDate}
                    disabled={(date) => {
                      if (selectedStartDate && date < selectedStartDate) return true;
                      return isDateBooked(date);
                    }}
                    locale={es}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-muted-foreground">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-muted-foreground">Ocupada</span>
            </div>
          </div>

          {/* Availability Summary */}
          {availability.length > 0 && (
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm font-medium text-foreground mb-2">Información de disponibilidad:</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {availability.map((avail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className={`inline-block w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        avail.status === "booked" ? "bg-red-500" : "bg-green-500"
                      }`}
                    ></span>
                    <span>
                      {avail.status === "booked" ? "Ocupado" : "Disponible"}:{" "}
                      {new Date(avail.start_date).toLocaleDateString("es-ES")} -{" "}
                      {new Date(avail.end_date).toLocaleDateString("es-ES")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};
