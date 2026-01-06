import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] text-gray-300 mt-16 border-t border-[#d4af37]/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Acerca de */}
          <div>
            <h3 className="text-[#d4af37] mb-4">AutoCenter</h3>
            <p className="text-sm mb-4">
              Tu tienda confiable de repuestos y accesorios automotrices. Calidad garantizada desde 2010.
            </p>
            <div className="flex gap-3">
              <button className="w-9 h-9 bg-[#2a2a2a] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#f0d068] hover:text-black rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:shadow-[#d4af37]/30">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 bg-[#2a2a2a] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#f0d068] hover:text-black rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:shadow-[#d4af37]/30">
                <Instagram className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 bg-[#2a2a2a] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#f0d068] hover:text-black rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:shadow-[#d4af37]/30">
                <Twitter className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-[#d4af37] mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><button className="hover:text-[#d4af37] transition-colors">Sobre Nosotros</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Catálogo de Productos</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Ofertas Especiales</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Blog Automotriz</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Preguntas Frecuentes</button></li>
            </ul>
          </div>

          {/* Servicio al cliente */}
          <div>
            <h4 className="text-[#d4af37] mb-4">Servicio al Cliente</h4>
            <ul className="space-y-2 text-sm">
              <li><button className="hover:text-[#d4af37] transition-colors">Rastrear Pedido</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Política de Devoluciones</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Garantías</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Métodos de Pago</button></li>
              <li><button className="hover:text-[#d4af37] transition-colors">Términos y Condiciones</button></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-[#d4af37] mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#d4af37]" />
                <span>Av. Principal 123, Ciudad Automotriz</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-[#d4af37]" />
                <span>1800-AUTO-PARTS</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-[#d4af37]" />
                <span>info@autopartspro.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm mb-2">Horario de atención:</p>
              <p className="text-xs text-gray-400">Lun - Vie: 8:00 AM - 8:00 PM</p>
              <p className="text-xs text-gray-400">Sáb: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#d4af37]/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2024 AutoParts Pro. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-xs text-gray-400">
            <button className="hover:text-[#d4af37] transition-colors">Privacidad</button>
            <button className="hover:text-[#d4af37] transition-colors">Cookies</button>
            <button className="hover:text-[#d4af37] transition-colors">Legal</button>
          </div>
        </div>
      </div>
    </footer>
  );
}