export interface CartItem {
  menuItem: {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    restaurantId: number;
    restaurantName: string;
  };
  quantity: number;
  specialInstructions?: string;
}

export interface Cart {
  items: CartItem[];
  restaurantId: number;
  restaurantName: string;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}
