export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
  isVegetarian: boolean;
  isVegan: boolean;
  category: string;
  preparationTime: number;
  restaurant?: {
    id: number;
    name: string;
  };
}
