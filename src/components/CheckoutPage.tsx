import { useState } from 'react';
import { CartItem } from '../types/product';
import { CreditCard, Lock, CheckCircle, Package, Mail, MapPin, User } from 'lucide-react';
import { formatMoneyUS } from '../utils/formatters';

interface CheckoutPageProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ cart, onClearCart, onNavigate }: CheckoutPageProps) {
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    // Información personal
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Dirección de envío
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    // Información de pago
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const subtotal = cart.reduce((total, item) => {
    const price = item.discount 
      ? item.price * (1 - item.discount / 100)
      : item.price;
    return total + (price * item.quantity);
  }, 0);

  const shipping = subtotal >= 100 ? 0 : 15;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular procesamiento del pedido
    setOrderComplete(true);
    setTimeout(() => {
      onClearCart();
    }, 2000);
  };

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="relative w-32 h-32 bg-gradient-to-br from-[#d4af37] to-[#f0d068] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-[#d4af37]/50 animate-pulse">
            <CheckCircle className="w-20 h-20 text-black" strokeWidth={2.5} />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/30 rounded-full" />
          </div>
          <h2 className="mb-4 text-white">¡Pedido Completado!</h2>
          <p className="text-gray-400 mb-2">
            Tu pedido ha sido procesado exitosamente.
          </p>
          <p className="text-gray-400 mb-8">
            Recibirás un correo de confirmación con los detalles de tu compra.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('home')}
              className="px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f0d068] text-black rounded-lg hover:from-[#f0d068] hover:to-[#d4af37] transition-all shadow-lg hover:shadow-xl hover:shadow-[#d4af37]/30"
            >
              Volver al Inicio
            </button>
            <button
              onClick={() => onNavigate('productos')}
              className="px-8 py-3 border-2 border-[#d4af37]/30 text-gray-300 hover:border-[#d4af37] hover:text-white rounded-lg transition-all"
            >
              Seguir Comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-white">Finalizar Compra</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20">
              <h3 className="mb-6 text-white">1. Información Personal</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block mb-2 text-gray-300">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block mb-2 text-gray-300">
                    Apellido *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-300">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block mb-2 text-gray-300">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20">
              <h3 className="mb-6 text-white">2. Dirección de Envío</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className="block mb-2 text-gray-300">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Calle, número, apartamento"
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none placeholder-gray-500"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block mb-2 text-gray-300">
                      Ciudad *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className="block mb-2 text-gray-300">
                      Estado/Provincia *
                    </label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      required
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20">
              <div className="flex items-center gap-2 mb-6">
                <h3 className="text-white">3. Información de Pago</h3>
                <Lock className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="block mb-2 text-gray-300">
                    Número de Tarjeta *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      required
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 pr-12 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none placeholder-gray-500"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
                  </div>
                </div>
                <div>
                  <label htmlFor="cardName" className="block mb-2 text-gray-300">
                    Nombre en la Tarjeta *
                  </label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    required
                    value={formData.cardName}
                    onChange={handleInputChange}
                    placeholder="Como aparece en la tarjeta"
                    className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none placeholder-gray-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiryDate" className="block mb-2 text-gray-300">
                      Fecha de Expiración *
                    </label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      required
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/AA"
                      maxLength={5}
                      className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block mb-2 text-gray-300">
                      CVV *
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      required
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 rounded-lg bg-[#0a0a0a] text-white border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none placeholder-gray-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1a1a1a] rounded-xl p-6 shadow-md border border-[#d4af37]/20 sticky top-24">
              <h3 className="mb-6 text-white">Resumen del Pedido</h3>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.map(item => {
                  const itemPrice = item.discount 
                    ? item.price * (1 - item.discount / 100)
                    : item.price;

                  return (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-[#0a0a0a] rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm line-clamp-2 mb-1 text-white">{item.name}</p>
                        <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#d4af37]">¢{formatMoneyUS(itemPrice * item.quantity)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="border-t border-[#d4af37]/20 pt-4 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">¢{formatMoneyUS(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Impuestos (10%)</span>
                  <span className="text-white">¢{formatMoneyUS(tax)}</span>
                </div>
                <div className="border-t border-[#d4af37]/20 pt-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-lg text-white">Total</span>
                    <span className="text-2xl text-[#d4af37]">
                      ¢{formatMoneyUS(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-6 py-4 bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-5 h-5" />
                Confirmar Pedido
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                🔒 Tu información está segura y encriptada
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}