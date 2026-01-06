import { ChevronRight, Flame } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

interface HeroBannerProps {
  onNavigate: (page: string) => void;
}

type Slide = {
  image: string;
  badge: string;
  title: string;
  subtitle: string;
};

export function HeroBanner({ onNavigate }: HeroBannerProps) {
  const slides: Slide[] = useMemo(
    () => [
      {
        image: '/images/Banners/Flamingo.jpg',
        badge: 'Ofertas de la Semana',
        title: 'Potencia Tu Auto con las Mejores Partes',
        subtitle:
          'Repuestos originales, accesorios premium y herramientas profesionales. Todo lo que necesitas para mantener tu vehículo en perfectas condiciones.',
      },
      {
        image: '/images/Banners/OST1.jpg',
        badge: 'Nuevos Ingresos',
        title: 'Accesorios Premium para Tu Vehículo',
        subtitle:
          'Dale estilo y protección con productos seleccionados. Calidad que se nota desde el primer día.',
      },
      {
        image: '/images/Banners/OST2.jpg',
        badge: 'Envíos Rápidos',
        title: 'Todo Para Mantenimiento y Detailing',
        subtitle:
          'Shampoo, ceras, abrillantadores y más. Lográ un acabado profesional en casa.',
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    const id = window.setInterval(next, 6000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const slide = slides[index];

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-xl">
      {/* Slides */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-xl text-white">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#f0d068] px-4 py-2 rounded-full mb-4 shadow-lg shadow-[#d4af37]/30">
            <Flame className="w-4 h-4 text-black" />
            <span className="text-sm text-black">{slide.badge}</span>
          </div>

          <h1 className="mb-4 text-4xl md:text-5xl lg:text-6xl">{slide.title}</h1>

          <p className="mb-8 text-lg text-gray-200">{slide.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('productos')}
              className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#f0d068] hover:from-[#f0d068] hover:to-[#d4af37] text-black rounded-lg transition-all flex items-center justify-center gap-2 group"
            >
              Explorar Productos
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('productos')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg transition-colors border-2 border-[#d4af37]/50 hover:border-[#d4af37]"
            >
              Ver Ofertas
            </button>
          </div>

          {/* Stats (igual que tu versión) */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#d4af37]/30">
            <div>
              <p className="text-3xl text-[#d4af37] mb-1">10K+</p>
              <p className="text-sm text-gray-300">Productos</p>
            </div>
            <div>
              <p className="text-3xl text-[#d4af37] mb-1">50K+</p>
              <p className="text-sm text-gray-300">Clientes</p>
            </div>
            <div>
              <p className="text-3xl text-[#d4af37] mb-1">4.9★</p>
              <p className="text-sm text-gray-300">Valoración</p>
            </div>
          </div>
        </div>
      </div>

      {/* Flechas */}
      <button
        type="button"
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 backdrop-blur px-3 py-2 text-white"
        aria-label="Anterior"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 backdrop-blur px-3 py-2 text-white"
        aria-label="Siguiente"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              i === index ? 'bg-[#d4af37] w-7' : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Ir al slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
