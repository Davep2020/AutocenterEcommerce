export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Abrillantadores'|'Aditivos' | 'Ceras'| 'Pinturas' |'Lavacar';
  brand: string;
  inStock: boolean;
  discount?: number;
  specifications?: { [key: string]: string };
  applicationInstructions?: string[];
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  items: CartItem[];
  total: number;
  shipping: number;
  subtotal: number;
}