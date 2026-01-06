import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { ProductsPage } from "./components/ProductsPage";
import { ProductDetail } from "./components/ProductDetail";
import { CartPage } from "./components/CartPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { useCart } from "./hooks/useCart";
import { products } from "./data/products";
import { Product } from "./types/product";
import { toast, Toaster } from 'sonner'
type Page =
  | "home"
  | "productos"
  | "detalle"
  | "carrito"
  | "checkout";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
  } = useCart();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const handleNavigate = (page: string, category?: string) => {
    setCurrentPage(page as Page);
    if (page !== "detalle") {
      setSelectedProduct(null);
    }
    if (page !== "productos") {
      setSearchQuery("");
      setSelectedCategory("");
    } else if (category) {
      setSelectedCategory(category);
    }
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage("detalle");
  };

  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
  ) => {
    addToCart(product, quantity);
    toast.success(`${product.name} agregado al carrito`, {
      duration: 2000,
      position: "bottom-right",
    });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const getRelatedProducts = (product: Product) => {
    return products
      .filter(
        (p) =>
          p.category === product.category &&
          p.id !== product.id,
      )
      .slice(0, 4);
  };

  return (
    <div className="min-h-screen bg-[#323435] flex flex-col">
      <Toaster />

      <Header
        cartCount={getCartCount()}
        onNavigate={handleNavigate}
        onSearch={handleSearch}
        currentPage={currentPage}
      />

      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            products={products}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "productos" && (
          <ProductsPage
            products={products}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
          />
        )}

        {currentPage === "detalle" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            relatedProducts={getRelatedProducts(
              selectedProduct,
            )}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            onBack={() => setCurrentPage("productos")}
          />
        )}

        {currentPage === "carrito" && (
          <CartPage
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === "checkout" && (
          <CheckoutPage
            cart={cart}
            onClearCart={clearCart}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}