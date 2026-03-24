export interface Farm {
  id: string;
  name: string;
  story: string;
  location: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  farmId: string;
  category: string;
  isOrganic: boolean;
  isGlutenFree: boolean;
  isNonGMO: boolean;
  stock: number;
  pickedAt: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
