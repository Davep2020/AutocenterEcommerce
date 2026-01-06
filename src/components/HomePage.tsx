import { HeroBanner } from './HeroBanner';
import { ProductCard } from './ProductCard';
import { Product } from '../types/product';
import { Wrench, Package, Shield, Truck, Star, Flame, Zap, ChevronRight } from 'lucide-react';

interface HomePageProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  onNavigate: (page: string, category?: string) => void;
}

export function HomePage({ products, onAddToCart, onViewDetails, onNavigate }: HomePageProps) {
  const featuredProducts = products.filter(p => p.discount).slice(0, 4);
  const newProducts = products.slice(0, 4);

  // Cambiado: Ahora usa 'image' en lugar de 'icon'
  const categories = [
    { 
      id: 'Abrillantadores', 
      name: 'Abrillantadores', 
      image: '/images/Iconos/Abrillantadores.png', // Coloca aquí la ruta de tu imagen
      color: 'from-[#d4af37] to-[#f0d068]' 
    },
    { 
      id: 'Aditivos', 
      name: 'Aditivos', 
      image: '/images/Iconos/Aditivo2.png',
      color: 'from-[#b8941f] to-[#d4af37]' 
    },
    { 
      id: 'Ceras', 
      name: 'Ceras', 
      image: '/images/Iconos/Ceras.png',
      color: 'from-[#d4af37] to-[#b8941f]' 
    },
    { 
      id: 'Pinturas', 
      name: 'Pinturas', 
      image: '/images/Iconos/Pinturas_automotrices.png',
      color: 'from-[#f0d068] to-[#d4af37]' 
    },
    { 
      id: 'Lavacar', 
      name: 'Lavacar', 
      image: '/images/Iconos/Lavacar.png',
      color: 'from-[#f0d068] to-[#d4af37]' 
    },
  ];

  const reviews = [
    {
      name: 'Carlos Méndez',
      rating: 5,
      comment: 'Excelente calidad de productos y envío rápido. Muy recomendado.',
      product: 'Kit de Herramientas'
    },
    {
      name: 'Ana Rodríguez',
      rating: 5,
      comment: 'Los mejores precios del mercado. Llevo años comprando aquí.',
      product: 'Aceite Sintético'
    },
    {
      name: 'Miguel Torres',
      rating: 5,
      comment: 'Atención al cliente excepcional. Resolvieron todas mis dudas.',
      product: 'Pastillas de Freno'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Banner */}
      <HeroBanner onNavigate={onNavigate} />
{/* Categories - MODIFICADO */}
      <section className="container mx-auto px-8">
        <h2 className="text-center mb-8 text-white">Explora por Categoría</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map(cat => {
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate('productos', cat.id)}
                className="group relative w-full max-w-[180px] mx-auto bg-[#2a2a2a] rounded-xl shadow-md hover:shadow-2xl hover:shadow-[#d4af37]/20 transition-all duration-300 border border-[#3a3a3a] hover:border-[#d4af37] overflow-hidden"
              >
                {/* Imagen de la categoría dentro de círculo dorado */}
                <div className="relative h-32 flex items-center justify-center bg-[#2a2a2a] p-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#d4af37] to-[#f0d068] flex items-center justify-center shadow-lg shadow-[#d4af37]/50 group-hover:shadow-xl group-hover:shadow-[#d4af37]/70 transition-all duration-300 group-hover:scale-105 p-1">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-16 w-16 object-contain drop-shadow-lg transition-all duration-300 [mix-blend-mode:multiply] group-hover:[mix-blend-mode:normal]"
                    />
                  </div>
                </div>
                
                {/* Nombre de la categoría */}
                <div className="p-4 bg-[#2a2a2a] border-t border-[#3a3a3a]">
                  <h4 className="text-center text-gray-300 group-hover:text-[#d4af37] transition-colors text-sm font-medium">
                    {cat.name}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </section>
      {/* Features 
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] text-white py-12 border-y border-[#d4af37]/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4 group">
              <div className="relative w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d068] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 transition-all">
                <Truck className="w-6 h-6 text-black" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 rounded-lg" />
              </div>           
            </div>
            <div className="flex items-start gap-4 group">
              <div className="relative w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d068] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 transition-all">
                <Shield className="w-6 h-6 text-black" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 rounded-lg" />
              </div>
              <div>
                <h4 className="mb-2 text-white">Garantía Total</h4>
                <p className="text-sm text-gray-400">Todos nuestros productos</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="relative w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d068] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 transition-all">
                <Package className="w-6 h-6 text-black" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 rounded-lg" />
              </div>
              <div>
                <h4 className="mb-2 text-white">Devoluciones Fáciles</h4>
                <p className="text-sm text-gray-400">Hasta 30 días después</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group">
              <div className="relative w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d068] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 transition-all">
                <Wrench className="w-6 h-6 text-black" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/20 rounded-lg" />
              </div>
              <div>
                <h4 className="mb-2 text-white">Soporte Técnico</h4>
                <p className="text-sm text-gray-400">Asesoría especializada</p>
              </div>
            </div>
          </div>
        </div>
      </section>
*/}
      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-[#d4af37]" />
            <h2 className="text-white">Ofertas Destacadas</h2>
          </div>
          <button 
            onClick={() => onNavigate('productos')}
            className="flex items-center gap-2 text-[#d4af37] hover:text-[#f0d068] transition-colors group"
          >
            Ver todo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* New Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-[#d4af37]" />
            <h2 className="text-white">Nuevos Productos</h2>
          </div>
          <button 
            onClick={() => onNavigate('productos')}
            className="flex items-center gap-2 text-[#d4af37] hover:text-[#f0d068] transition-colors group"
          >
            Ver todo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] text-white py-16 border-y border-[#d4af37]/20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-4 text-white">Lo Que Dicen Nuestros Clientes</h2>
          <p className="text-center text-gray-400 mb-12">Miles de clientes satisfechos confían en nosotros</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="relative group bg-[#0a0a0a]/50 backdrop-blur-sm rounded-xl p-6 border border-[#d4af37]/30 hover:border-[#d4af37] transition-all hover:shadow-lg hover:shadow-[#d4af37]/10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 to-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
                <div className="relative">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
                    ))}
                  </div>
                  <p className="mb-4 text-gray-300">"{review.comment}"</p>
                  <div>
                    <p className="text-white">{review.name}</p>
                    <p className="text-sm text-gray-400">Compró: {review.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4">
        <div className="relative bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] rounded-2xl p-8 md:p-12 text-white border border-[#d4af37]/20 overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent" />
          <div className="relative max-w-2xl mx-auto text-center">
            <h2 className="mb-4 text-white">Suscríbete a Nuestro Newsletter</h2>
            <p className="mb-8 text-gray-300">
              Recibe ofertas exclusivas, tips de mantenimiento y novedades directo en tu email
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-3 rounded-lg bg-[#0a0a0a] border border-[#d4af37]/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black rounded-lg transition-all shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/30">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}