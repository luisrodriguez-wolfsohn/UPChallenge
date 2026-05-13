import CategoryList from "@/components/CategoryList";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import SearchBarAdvanced from "@/components/SearchBarAdvanced";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
}

const PRODUCTS_PER_PAGE = 10;

const Index = () => {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      // Fetch only first 15 products with their first image
      const { data } = await supabase
        .from("products")
        .select("id, name, description, product_images(image_url)")
        .order("created_at", { ascending: false })
        .limit(15);

      if (data) {
        // Shuffle all products
        const shuffled = data
          .map((p: any) => ({
            id: p.id,
            name: p.name,
            description: p.description,
            image_url: p.product_images?.[0]?.image_url || null,
          }))
          .sort(() => Math.random() - 0.5);
        setAllProducts(shuffled);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Filter by search and date range
  const filtered = allProducts.filter((p) => {
    const matchesSearch = search === "" || p.name.toLowerCase().includes(search.toLowerCase());
    // Date filtering would happen here if we had product dates in the products table
    return matchesSearch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filtered.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, startDate, endDate]);

  const handleSearch = (query: string, sDate: Date | null, eDate: Date | null) => {
    setSearch(query);
    setStartDate(sDate);
    setEndDate(eDate);
    setSearching(true);
    setTimeout(() => setSearching(false), 500);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Calculate which page numbers to show
  const getPaginationNumbers = () => {
    const delta = 2; // Mostrar 2 páginas antes y después de la actual
    const left = Math.max(1, currentPage - delta);
    const right = Math.min(totalPages, currentPage + delta);

    const pages: (number | string)[] = [];

    // Primera página
    if (left > 1) {
      pages.push(1);
      if (left > 2) {
        pages.push("...");
      }
    }

    // Páginas del rango
    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    // Última página
    if (right < totalPages) {
      if (right < totalPages - 1) {
        pages.push("...");
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const paginationNumbers = getPaginationNumbers();

  return (
    <Layout>
      {/* Search Section - Full Width */}
      <SearchBarAdvanced onSearch={handleSearch} loading={searching} />

      <div className="container mx-auto px-4 py-10 space-y-10">
        {/* Categories */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Categorías</h2>
          <CategoryList />
        </section>

        {/* Recommendations */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Recomendaciones</h2>
          {loading ? (
            <p className="text-muted-foreground">Cargando productos...</p>
          ) : filtered.length === 0 ? (
            <p className="text-muted-foreground">No se encontraron productos.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    description={product.description}
                    imageUrl={product.image_url}
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex flex-col gap-4 mt-8 items-center">
                  {/* Page Numbers */}
                  <div className="flex items-center gap-2 flex-wrap justify-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </Button>

                    {/* Page number buttons */}
                    <div className="flex items-center gap-1">
                      {paginationNumbers.map((page, index) => (
                        page === "..." ? (
                          <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
                            ...
                          </span>
                        ) : (
                          <Button
                            key={page}
                            variant={page === currentPage ? "default" : "outline"}
                            size="sm"
                            onClick={() => goToPage(page as number)}
                            className="min-w-10"
                          >
                            {page}
                          </Button>
                        )
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className="gap-1"
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Page info */}
                  <p className="text-sm text-muted-foreground">
                    Página {currentPage} de {totalPages} ({filtered.length} productos)
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Index;
