import { Search, ShoppingCart, Menu, X, Zap, Phone } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
 onNavigate: (page: string, category?: string) => void;
  onSearch: (query: string) => void;
  currentPage: string;
}

export function Header({ cartCount, onNavigate, onSearch, currentPage }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    onNavigate('productos');
  };

  const categories = [
    { id: 'Abrillantadores', label: 'Abrillantadores' },
    { id: 'Aditivos', label: 'Aditivos' },
    { id: 'Ceras', label: 'Ceras' },
    { id: 'Pinturas', label: 'Pinturas' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a1a]/95 backdrop-blur-md shadow-lg border-b border-[#d4af37]/20">
      {/* Top Bar */}
       {/*<div className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-black py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <p className="text-sm">Envío GRATIS en compras superiores a $100</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <p className="text-sm">Atención al cliente: 1800-AUTO-PARTS</p>
          </div>
        </div>
      </div>*/}

      {/* Main Header */}
      <div className="container mx-auto px-1 py-1">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1 hover:opacity-80 transition-opacity group"
          >
<div className="flex items-center shrink-0">
  <img
    src={"/images/Logos/Autocenter.png"}
    alt="AutoParts Pro"
className="h-20 md:h-13 w-auto max-w-[220px] md:max-w-[280px] object-contain"
    draggable={false}
  />
</div>


          </button>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:flex">
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Buscar productos, marcas, categorías..."
                className="w-full px-4 py-3 pr-12 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/20 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] rounded-md transition-all shadow-md hover:shadow-lg hover:shadow-[#d4af37]/30"
              >
                <Search className="w-5 h-5 text-black" />
              </button>
            </div>
          </form>
          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('carrito')}
              className="relative p-3 hover:bg-[#2a2a2a] rounded-lg transition-all group"
            >
              <ShoppingCart className="w-6 h-6 text-white group-hover:text-[#d4af37] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="mt-4 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar productos..."
              className="w-full px-4 py-2 pr-10 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-gradient-to-r from-[#d4af37] to-[#f0d068] rounded transition-all"
            >
              <Search className="w-4 h-4 text-black" />
            </button>
          </div>
        </form>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-4 mt-2 pt-4 border-t border-[#d4af37]/20">
          <button
            onClick={() => onNavigate('home')}
            className={`text-sm hover:text-[#d4af37] transition-colors ${
              currentPage === 'home' ? 'text-[#d4af37]' : 'text-gray-300'
            }`}
          >
            Inicio
          </button>
          <button
            onClick={() => onNavigate('productos')}
            className={`text-sm hover:text-[#d4af37] transition-colors ${
              currentPage === 'productos' ? 'text-[#d4af37]' : 'text-gray-300'
            }`}
          >
            Todos los Productos
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                onNavigate('productos', cat.id);
                // La categoría se filtrará en la página de productos
              }}
              className="text-sm text-gray-300 hover:text-[#d4af37] transition-colors"
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2a2a2a] border-t border-[#d4af37]/20">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 hover:text-[#d4af37] transition-colors ${
                currentPage === 'home' ? 'text-[#d4af37]' : 'text-gray-300'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => {
                onNavigate('productos');
                setMobileMenuOpen(false);
              }}
              className={`text-left py-2 hover:text-[#d4af37] transition-colors ${
                currentPage === 'productos' ? 'text-[#d4af37]' : 'text-gray-300'
              }`}
            >
              Todos los Productos
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  onNavigate('productos', cat.id);
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 text-gray-300 hover:text-[#d4af37] transition-colors"
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}