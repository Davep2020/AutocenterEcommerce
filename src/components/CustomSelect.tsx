import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

interface Option {
  id: string;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  searchPlaceholder?: string;
}

export function CustomSelect({ 
  options, 
  value, 
  onChange, 
  placeholder, 
  className = '',
  searchPlaceholder = 'Buscar...'
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const selectRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find(opt => opt.id === value);

  // Filtrar opciones basadas en la búsqueda
  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus en el input de búsqueda cuando se abre el dropdown
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Resetear el índice destacado cuando cambia el filtro
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchQuery]);

  // Navegación con teclado
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < filteredOptions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredOptions[highlightedIndex]) {
          handleSelect(filteredOptions[highlightedIndex].id);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setSearchQuery('');
        break;
    }
  };

  const handleSelect = (optionId: string) => {
    onChange(optionId);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setSearchQuery('');
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div ref={selectRef} className={`relative ${className}`} onKeyDown={handleKeyDown}>
      <button
        onClick={handleToggle}
        className="w-full px-4 py-3 bg-[#1a1a1a] text-white rounded-lg shadow-md border border-[#d4af37]/20 hover:border-[#d4af37]/40 focus:border-[#d4af37] focus:outline-none transition-all flex items-center justify-between group"
      >
        <span className="text-left flex-1 truncate">
          {selectedOption ? selectedOption.label : placeholder || 'Seleccionar...'}
        </span>
        <ChevronDown 
          className="w-5 h-5 icon-premium-stroke flex-shrink-0 ml-2"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease'
          }}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-[#1a1a1a] border border-[#d4af37]/30 rounded-lg shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Search Input */}
          <div className="p-3 border-b border-[#d4af37]/20 bg-[#0a0a0a]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 icon-premium-stroke" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-8 py-2 bg-[#1a1a1a] border border-[#d4af37]/30 rounded-lg text-white placeholder-gray-500 focus:border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/20 transition-all text-sm"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-[#d4af37]/10 rounded transition-colors"
                >
                  <X className="w-3 h-3 icon-premium-stroke" />
                </button>
              )}
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-64 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors ${
                    option.id === value
                      ? 'bg-gradient-to-r from-[#d4af37]/20 to-[#f0d068]/10 text-[#d4af37]'
                      : highlightedIndex === index
                      ? 'bg-[#2a2a2a]'
                      : 'text-gray-300 hover:bg-[#2a2a2a]'
                  }`}
                >
                  <span className="flex-1 truncate">{option.label}</span>
                  {option.id === value && (
                    <Check className="w-4 h-4 icon-premium-stroke flex-shrink-0 ml-2" />
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-gray-500">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No se encontraron resultados</p>
                <p className="text-xs mt-1">Intenta con otro término</p>
              </div>
            )}
          </div>

          {/* Results Counter */}
          {searchQuery && filteredOptions.length > 0 && (
            <div className="px-4 py-2 border-t border-[#d4af37]/20 bg-[#0a0a0a] text-xs text-gray-500">
              {filteredOptions.length} {filteredOptions.length === 1 ? 'resultado' : 'resultados'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}