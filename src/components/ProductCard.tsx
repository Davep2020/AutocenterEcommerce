import { ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '../types/product';
import { formatMoneyUS } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const finalPrice = product.discount 
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="group bg-[#1a1a1a] rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-300 border border-[#d4af37]/20 hover:border-[#d4af37]">
      {/* Image */}
      <div
      onClick={() => onViewDetails(product)} 
      className="relative aspect-square overflow-hidden bg-[#0a0a0a]">
        <img
          src={product.image}
          alt={product.name}
           
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.discount && (
            <span className="bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black px-3 py-1 rounded-full text-sm shadow-lg backdrop-blur-sm">
              -{product.discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="bg-[#2a2a2a] text-white px-3 py-1 rounded-full text-sm">
              Agotado
            </span>
          )}
        </div>

        {/* Quick View Button */}
        <button
          onClick={() => onViewDetails(product)}
          className="absolute top-3 right-3 w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-[#d4af37] hover:text-black border border-[#d4af37]/30"
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category & Brand */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-gray-400 uppercase">{product.category}</span>
          <span className="text-xs text-gray-500">•</span>
          <span className="text-xs text-[#d4af37]">{product.brand}</span>
        </div>

        {/* Title */}
 <h3 
          onClick={() => onViewDetails(product)}
          className="mb-2 line-clamp-2 h-12 flex items-start cursor-pointer hover:text-[#e1c071] transition-colors text-white"
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
            <span className="text-sm text-white">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.reviews} reseñas)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          {product.discount ? (
            <>
              <span className="text-gray-500 line-through text-sm">
                ¢{formatMoneyUS(product.price)}
              </span>
              <span className="text-[#d4af37]">
                ¢{formatMoneyUS(finalPrice)}
              </span>
            </>
          ) : (
            <span className="text-[#d4af37]">
              ¢{formatMoneyUS(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ${
            product.inStock
              ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black'
              : 'bg-[#2a2a2a] text-gray-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          {product.inStock ? 'Agregar al Carrito' : 'No Disponible'}
        </button>
      </div>
    </div>
  );
}