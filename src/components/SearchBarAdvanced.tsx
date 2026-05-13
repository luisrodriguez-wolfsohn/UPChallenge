import { useEffect, useState } from "react";
import { Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface SearchBarAdvancedProps {
  onSearch: (query: string, startDate: Date | null, endDate: Date | null) => void;
  loading?: boolean;
}

const SearchBarAdvanced = ({ onSearch, loading = false }: SearchBarAdvancedProps) => {
  const [query, setQuery] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch suggestions from products
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 2) {
        setSuggestions([]);
        return;
      }

      const { data } = await supabase
        .from("products")
        .select("name")
        .ilike("name", `%${query}%`)
        .limit(5);

      if (data) {
        setSuggestions(data.map((p: any) => p.name));
      }
    };

    const timer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = () => {
    onSearch(query, startDate, endDate);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="w-full bg-gradient-to-b from-primary/10 to-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Buscar Productos</h2>
          <p className="text-muted-foreground">
            Encuentra los productos perfectos usando nuestro buscador avanzado
          </p>
        </div>

        <Card className="p-6 shadow-lg">
          <div className="space-y-4">
            {/* Search Input with Suggestions */}
            <div className="relative">
              <label className="block text-sm font-medium text-foreground mb-2">
                Nombre del Producto
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Busca por nombre del producto..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onKeyPress={handleKeyPress}
                  onFocus={() => query.length > 0 && setShowSuggestions(true)}
                  className="pl-10 h-11"
                />
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-2 hover:bg-accent hover:text-accent-foreground transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Date Range Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Fecha de Inicio
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal h-11"
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      {startDate
                        ? format(startDate, "d 'de' MMMM 'de' yyyy", { locale: es })
                        : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={startDate || undefined}
                      onSelect={setStartDate}
                      disabled={(date) =>
                        endDate ? date > endDate : false
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Fecha de Fin
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal h-11"
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      {endDate
                        ? format(endDate, "d 'de' MMMM 'de' yyyy", { locale: es })
                        : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={endDate || undefined}
                      onSelect={setEndDate}
                      disabled={(date) =>
                        startDate ? date < startDate : false
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Search Button */}
            <Button
              onClick={handleSearch}
              className="w-full h-11 text-base font-semibold"
              disabled={!query && !startDate && !endDate}
            >
              {loading ? "Buscando..." : "Realizar Búsqueda"}
            </Button>

            {/* Clear Filters */}
            {(query || startDate || endDate) && (
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setStartDate(null);
                  setEndDate(null);
                }}
                className="w-full"
              >
                Limpiar Filtros
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SearchBarAdvanced;
