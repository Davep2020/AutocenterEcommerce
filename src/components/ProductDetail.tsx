import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { ProductCard } from './ProductCard';
import {
  Star,
  ShoppingCart,
  Minus,
  Plus,
  ChevronLeft,
  Shield,
  RotateCcw,
  Check,
  ClipboardList,
  Wrench
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
  onViewDetails: (product: Product) => void;
  onBack: () => void;
}

export function ProductDetail({ product, relatedProducts, onAddToCart, onViewDetails, onBack }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

   // ✅ OPCIÓN 1: Formateador (miles con , y decimales con .)
  const moneyUS = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  // Inicializar tab según qué datos estén disponibles
  const getInitialTab = (): 'specs' | 'instructions' => {
    if (product.specifications) return 'specs';
    if (product.applicationInstructions) return 'instructions';
    return 'specs';
  };

  const [activeTab, setActiveTab] = useState<'specs' | 'instructions'>(getInitialTab());

  // Array de imágenes
  const images = [product.image, product.image, product.image, product.image];

  // Auto-rotación de imágenes cada 3 segundos
  useEffect(() => {
    if (!isAutoRotating) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        setSelectedImage(images[nextIndex]);
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoRotating, images]);

  // Detener auto-rotación cuando el usuario selecciona manualmente una imagen
  const handleImageSelect = (img: string, index: number) => {
    setSelectedImage(img);
    setCurrentImageIndex(index);
    setIsAutoRotating(false);

    setTimeout(() => {
      setIsAutoRotating(true);
    }, 5000);
  };

  const finalPrice = product.discount ? product.price * (1 - product.discount / 100) : product.price;

  const handleAddToCart = () => onAddToCart(product, quantity);

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-[#d4af37] mb-6 transition-colors group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform icon-premium-stroke" />
        Volver a productos
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div>
          {/* Main Image */}
          <div className="relative aspect-square bg-[#0a0a0a] rounded-2xl overflow-hidden mb-4 border border-[#d4af37]/20 shadow-xl group">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {product.discount && (
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black px-4 py-2 rounded-full shadow-lg backdrop-blur-sm">
                  -{product.discount}% OFF
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => handleImageSelect(img, idx)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all shadow-md hover:shadow-lg ${
                  selectedImage === img
                    ? 'border-[#d4af37] shadow-[#d4af37]/30 scale-105'
                    : 'border-[#d4af37]/20 hover:border-[#d4af37]/40'
                }`}
              >
                <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                {currentImageIndex === idx && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#d4af37]/20 to-transparent pointer-events-none" />
                )}
              </button>
            ))}
          </div>

          {/* Indicadores de carrusel */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleImageSelect(images[idx], idx)}
                className={`transition-all ${
                  currentImageIndex === idx
                    ? 'w-8 h-2 bg-gradient-to-r from-[#d4af37] to-[#f0d068] rounded-full'
                    : 'w-2 h-2 bg-[#d4af37]/30 rounded-full hover:bg-[#d4af37]/50'
                }`}
                aria-label={`Ver imagen ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          {/* Category & Brand */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm uppercase backdrop-blur-sm">
              {product.category}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-[#d4af37]">{product.brand}</span>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-white">{product.name}</h1>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 icon-premium-animated ${
                      i < Math.floor(product.rating) ? 'fill-[#d4af37] text-[#d4af37]' : 'fill-gray-600 text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-white">{product.rating}</span>
            </div>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400">{product.reviews} reseñas</span>
            <span className="text-gray-500">|</span>
            <span className={product.inStock ? 'text-green-400' : 'text-red-400'}>
              {product.inStock ? '✓ En stock' : 'Agotado'}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-400 mb-6">{product.description}</p>

          {/* Price */}
          <div className="bg-[#1a1a1a] border border-[#d4af37]/20 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-2">
              {product.discount ? (
                <>
                  <span className="text-gray-500 line-through text-xl">¢{moneyUS.format(product.price)}</span>
                  <span className="bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black px-3 py-1 rounded-full">
                    -{product.discount}%
                  </span>
                </>
              ) : null}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl text-[#d4af37]">¢{moneyUS.format(finalPrice)}</span>
              <span className="text-gray-500">CRC</span>
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex gap-4 mb-8">
            <div className="flex items-center border-2 border-[#d4af37]/30 rounded-lg">
              <button onClick={decrementQuantity} className="px-4 py-3 hover:bg-[#2a2a2a] transition-colors text-white">
                <Minus className="w-5 h-5" />
              </button>
              <span className="px-6 py-3 border-x-2 border-[#d4af37]/30 min-w-[80px] text-center text-white">
                {quantity}
              </span>
              <button onClick={incrementQuantity} className="px-4 py-3 hover:bg-[#2a2a2a] transition-colors text-white">
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
                product.inStock
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black'
                  : 'bg-[#2a2a2a] text-gray-500 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {product.inStock ? 'Agregar al Carrito' : 'No Disponible'}
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 p-4 bg-[#1a1a1a] border border-[#d4af37]/20 rounded-lg hover:border-[#d4af37]/40 transition-colors group">
              <Shield className="w-6 h-6 icon-premium-hover flex-shrink-0" />
              <div>
                <p className="text-sm text-white">Garantía</p>
                <p className="text-xs text-gray-400">100% Original</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-[#1a1a1a] border border-[#d4af37]/20 rounded-lg hover:border-[#d4af37]/40 transition-colors group">
              <RotateCcw className="w-6 h-6 icon-premium-hover flex-shrink-0" />
              <div>
                <p className="text-sm text-white">Devolución</p>
                <p className="text-xs text-gray-400">30 días</p>
              </div>
            </div>
          </div>

          {/* Tabs - Specifications & Instructions */}
          {(product.specifications || product.applicationInstructions) && (
            <div className="border-t border-[#d4af37]/20 pt-6">
              {/* Tab Headers */}
              <div className="flex gap-2 mb-6 bg-[#0a0a0a]/40 p-2 rounded-xl border border-[#d4af37]/20">
                {product.specifications && (
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                      activeTab === 'specs'
                        ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-[#323435] font-semibold shadow-lg shadow-[#d4af37]/30'
                        : 'text-[#acb3b9] hover:text-white hover:bg-[#3a3c3e]'
                    }`}
                  >
                    <Wrench className="w-5 h-5" />
                    <span>Especificaciones Técnicas</span>
                  </button>
                )}

                {product.applicationInstructions && (
                  <button
                    onClick={() => setActiveTab('instructions')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                      activeTab === 'instructions'
                        ? 'bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-[#323435] font-semibold shadow-lg shadow-[#d4af37]/30'
                        : 'text-[#acb3b9] hover:text-white hover:bg-[#3a3c3e]'
                    }`}
                  >
                    <ClipboardList className="w-5 h-5" />
                    <span>Instrucciones de Aplicación</span>
                  </button>
                )}
              </div>

              {/* Tab Content */}
              <div className="relative">
                {/* Specifications Tab */}
                {activeTab === 'specs' && product.specifications && (
                  <div className="animate-fadeIn bg-[#0a0a0a]/50 backdrop-blur-sm rounded-xl p-6 border border-[#d4af37]/20">
                    <div className="space-y-3">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between items-center py-3 px-4 rounded-lg hover:bg-[#3a3c3e] transition-colors group"
                        >
                          <span className="text-gray-400 flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity" />
                            {key}
                          </span>
                          <span className="text-white">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Instructions Tab */}
                {activeTab === 'instructions' && product.applicationInstructions && (
                  <div className="animate-fadeIn bg-[#0a0a0a]/50 backdrop-blur-sm rounded-xl p-6 border border-[#d4af37]/20">
                    <ol className="space-y-3">
                      {product.applicationInstructions.map((instruction, index) => (
                        <li key={index} className="flex gap-4 group">
                          {/* Mantener look original + solo mejorar contraste del número */}
                          <span className="flex-shrink-0 w-7 h-7 bg-gradient-to-br from-[#d4af37] to-[#f0d068] text-[#323435] font-bold rounded-full flex items-center justify-center text-sm shadow-lg group-hover:scale-110 transition-transform">
                            {index + 1}
                          </span>
                          <p className="text-gray-300 flex-1 pt-0.5">{instruction}</p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-6 pt-6 border-t border-[#d4af37]/20">
                      {/* Mantener estilo original + mejor contraste en texto */}
                      <div className="flex items-start gap-3 text-sm bg-[#d4af37]/5 rounded-lg p-4 border border-[#d4af37]/20">
                        <Shield className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#d4af37]" />
                        <p className="text-sm text-[#acb3b9]">
                          <span className="font-bold text-[#d4af37]">Importante:</span> Si no tiene experiencia,
                          recomendamos que un profesional realice la instalación. Consulte siempre el manual de su vehículo.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="mb-8 text-white">Productos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                product={relProduct}
                onAddToCart={(p) => onAddToCart(p, 1)}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
