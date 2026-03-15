export type Category = 'Eyeglasses' | 'Sunglasses' | 'Computer Glasses';
export type Gender = 'Men' | 'Women' | 'Kids';
export type Shape = 'Rectangle' | 'Square' | 'Round' | 'Cat-Eye' | 'Aviator';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // For sale items
  category: Category;
  gender: Gender;
  shape: Shape;
  color: string;
  size: 'Small' | 'Medium' | 'Wide';
  frameWidth: number; // in mm
  images: string[];
  isTryOnAvailable: boolean;
  isWishlisted?: boolean;
}

export type PowerType = 'Zero Power' | 'Single Vision' | 'Progressive / Bifocals' | 'Frame Only';
export type LensType = 'Standard' | 'Anti-Glare' | 'Blu Screen' | 'Premium Blu';

export interface LensSelection {
  powerType: PowerType;
  lensType: LensType;
  lensPrice: number;
  prescriptionInfo?: string;
}

export interface CartItem {
  id: string; // unique ID for cart entry
  product: Product;
  lensSelection?: LensSelection;
  quantity: number;
}
