import { useState,useEffect, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../types/product';
import { SlidersHorizontal, X, Grid3x3, List } from 'lucide-react';
import { CustomSelect } from './CustomSelect';

interface ProductsPageProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  searchQuery?: string;
    selectedCategory?: string;
}

export function ProductsPage({ products, onAddToCart, onViewDetails, searchQuery,selectedCategory: selectedCategoryProp = 'todos', }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedBrand, setSelectedBrand] = useState<string>('todos');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);
useEffect(() => {
  const normalized = selectedCategoryProp?.trim() ? selectedCategoryProp : 'todos';
  setSelectedCategory(normalized);
}, [selectedCategoryProp]);


  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'Abrillantadores', label: 'Abrillantadores' },
    { id: 'Aditivos', label: 'Aditivos' },
    { id: 'Ceras', label: 'Ceras' },
    { id: 'Pinturas', label: 'Pinturas' },
     { id: 'Lavacar', label: 'Lavacar' }
  ];

  const brands = useMemo(() => {
    const uniqueBrands = [...new Set(products.map(p => p.brand))];
    return [{ id: 'todos', label: 'Todas las marcas' }, ...uniqueBrands.map(b => ({ id: b, label: b }))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category
    if (selectedCategory !== 'todos') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Brand
    if (selectedBrand !== 'todos') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // Price
    filtered = filtered.filter(p => {
      const price = p.discount ? p.price * (1 - p.discount / 100) : p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => {
          const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceA - priceB;
        });
        break;
      case 'price-desc':
        filtered.sort((a, b) => {
          const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
          const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;
          return priceB - priceA;
        });
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [products, selectedCategory, selectedBrand, priceRange, sortBy, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('todos');
    setSelectedBrand('todos');
    setPriceRange([0, 15000]);
    setSortBy('featured');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-white">Catálogo de Productos</h1>
        {searchQuery && (
          <p className="text-gray-400">
            Resultados de búsqueda para: <span className="text-[#d4af37]">\"{searchQuery}\"</span>
          </p>
        )}
        <p className="text-gray-400 mt-2">{filteredProducts.length} productos encontrados</p>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            {/* Categories */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 hover:shadow-lg hover:shadow-[#d4af37]/5 transition-shadow">
              <h3 className="mb-4 text-white">Categorías</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black shadow-lg shadow-[#d4af37]/30'
                        : 'text-gray-300 hover:bg-[#2a2a2a]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 hover:shadow-lg hover:shadow-[#d4af37]/5 transition-shadow">
              <h3 className="mb-4 text-white">Marcas</h3>
              <CustomSelect
                options={brands}
                value={selectedBrand}
                onChange={setSelectedBrand}
              />
            </div>

            {/* Price Range */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 hover:shadow-lg hover:shadow-[#d4af37]/5 transition-shadow">
              <h3 className="mb-4 text-white">Rango de Precio</h3>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="15000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-[#d4af37]"
                />
                <div className="flex justify-between text-sm text-gray-400">
                  <span>¢{priceRange[0]}</span>
                  <span>¢{priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Reset Filters */}
            <button
              onClick={resetFilters}
              className="w-full px-4 py-2 bg-[#2a2a2a] hover:bg-[#d4af37] hover:text-black text-gray-300 rounded-lg transition-colors"
            >
              Limpiar Filtros
            </button>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Mobile Filters Button & Sort */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#1a1a1a] rounded-lg shadow-md border border-[#d4af37]/20 text-white"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filtros
            </button>
            <CustomSelect
              options={[
                { id: 'featured', label: 'Destacados' },
                { id: 'price-asc', label: 'Precio: Menor a Mayor' },
                { id: 'price-desc', label: 'Precio: Mayor a Menor' },
                { id: 'rating', label: 'Mejor Valorados' },
                { id: 'name', label: 'Nombre A-Z' }
              ]}
              value={sortBy}
              onChange={setSortBy}
              className="flex-1 lg:flex-none lg:w-64"
            />
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowFilters(false)}>
              <div 
                className="absolute right-0 top-0 h-full w-80 bg-[#1a1a1a] p-6 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-white">Filtros</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Categories */}
                  <div>
                    <h4 className="mb-3 text-white">Categorías</h4>
                    <div className="space-y-2">
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                            selectedCategory === cat.id
                              ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black'
                              : 'text-gray-300 hover:bg-[#2a2a2a]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div>
                    <h4 className="mb-3 text-white">Marcas</h4>
                    <CustomSelect
                      options={brands}
                      value={selectedBrand}
                      onChange={setSelectedBrand}
                    />
                  </div>

                  {/* Price Range */}
                  <div>
                    <h4 className="mb-3 text-white">Rango de Precio</h4>
                    <input
                      type="range"
                      min="0"
                      max="15000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-[#d4af37]"
                    />
                    <div className="flex justify-between text-sm text-gray-400 mt-2">
                      <span>¢{priceRange[0]}</span>
                      <span>¢{priceRange[1]}</span>
                    </div>
                  </div>

                  <button
                    onClick={resetFilters}
                    className="w-full px-4 py-2 bg-[#2a2a2a] hover:bg-[#d4af37] hover:text-black text-gray-300 rounded-lg transition-colors"
                  >
                    Limpiar Filtros
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 mb-4">No se encontraron productos con estos filtros</p>
              <button
                onClick={resetFilters}
                className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black rounded-lg hover:from-[#f0d068] hover:to-[#d4af37] transition-all"
              >
                Limpiar Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}