import { CartItem } from '../types/product';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatMoneyUS } from '../utils/formatters';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onNavigate: (page: string) => void;
}

export function CartPage({ cart, onUpdateQuantity, onRemoveItem, onNavigate }: CartPageProps) {
  const subtotal = cart.reduce((total, item) => {
    const price = item.discount 
      ? item.price * (1 - item.discount / 100)
      : item.price;
    return total + (price * item.quantity);
  }, 0);

  const shipping = subtotal >= 100 ? 0 : 15;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="relative w-32 h-32 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#d4af37]/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
            <ShoppingBag className="w-16 h-16 text-gray-500" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af37]/0 to-[#d4af37]/10 rounded-full" />
          </div>
          <h2 className="mb-4 text-white">Tu carrito está vacío</h2>
          <p className="text-gray-400 mb-8">
            Agrega productos para comenzar tu compra
          </p>
          <button
            onClick={() => onNavigate('productos')}
            className="px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black rounded-lg hover:from-[#f0d068] hover:to-[#d4af37] transition-all shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/30"
          >
            Explorar Productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-white">Carrito de Compras</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => {
            const itemPrice = item.discount 
              ? item.price * (1 - item.discount / 100)
              : item.price;

            return (
              <div key={item.id} className="group bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 hover:shadow-lg hover:shadow-[#d4af37]/10 transition-all">
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="relative w-32 h-32 flex-shrink-0 bg-[#0a0a0a] rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af37]/0 to-[#d4af37]/10 rounded-lg" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    {/* Category & Brand */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-gray-500 uppercase">{item.category}</span>
                      <span className="text-xs text-gray-600">•</span>
                      <span className="text-xs text-[#d4af37]">{item.brand}</span>
                    </div>

                    {/* Name */}
                    <h3 className="mb-2 line-clamp-2 text-white">{item.name}</h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      {item.discount && (
                        <span className="text-sm text-gray-500 line-through">
                          ¢{formatMoneyUS(item.price)}
                        </span>
                      )}
                      <span className="text-[#d4af37]">
                        ¢{formatMoneyUS(itemPrice)}
                      </span>
                      {item.discount && (
                        <span className="text-xs bg-[#d4af37]/20 text-[#d4af37] px-2 py-0.5 rounded-full">
                          -{item.discount}%
                        </span>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border-2 border-[#d4af37]/30 rounded-lg">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-[#2a2a2a] transition-colors text-white"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 border-x-2 border-[#d4af37]/30 min-w-[60px] text-center text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-[#2a2a2a] transition-colors text-white"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="hidden md:block text-right">
                    <p className="text-sm text-gray-400 mb-2">Subtotal</p>
                    <p className="text-xl text-[#d4af37]">
                      ¢{formatMoneyUS(itemPrice * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 sticky top-24">
            <h3 className="mb-6 text-white">Resumen del Pedido</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} productos)</span>
                <span className="text-white">¢{formatMoneyUS(subtotal)}</span>
              </div>
              
              

              <div className="border-t border-[#d4af37]/20 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-lg text-white">Total</span>
                  <span className="text-2xl text-[#d4af37]">
                    ¢{formatMoneyUS(total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black rounded-lg transition-all flex items-center justify-center gap-2 mb-4"
            >
              Proceder al Pago
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => onNavigate('productos')}
              className="w-full py-3 border-2 border-[#d4af37]/30 text-gray-300 hover:border-[#d4af37] hover:text-white rounded-lg transition-colors"
            >
              Continuar Comprando
            </button>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-[#d4af37]/20 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 bg-[#d4af37]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#d4af37]">✓</span>
                </div>
                <span>Pago seguro y encriptado</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 bg-[#d4af37]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#d4af37]">✓</span>
                </div>
                <span>Devolución gratis hasta 30 días</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 bg-[#d4af37]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#d4af37]">✓</span>
                </div>
                <span>Garantía en todos los productos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}