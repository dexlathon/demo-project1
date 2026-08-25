export type CategoryType = 'all' | 'drinks' | 'icecreams' | 'milkshakes' | 'desserts' | 'pastries';

export interface CategoryInfo {
  id: CategoryType;
  label: string;
  icon: string;
  description: string;
}

export interface CafeteriaItem {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  description: string;
  image: string;
  badge?: string;
  calories: number;
  prepTime: string;
  rating: number;
  isVegetarian?: boolean;
}

export interface CartItem {
  item: CafeteriaItem;
  quantity: number;
  note?: string;
}

export interface OrderReceipt {
  tokenNumber: string;
  timestamp: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  customerType: 'Dine-In' | 'Takeaway';
  chefNote?: string;
}
