export interface Restaurant {
  id: number;
  name: string;
  description: string;
  address: string;
  city: string;
  phoneNumber: string;
  imageUrl: string;
  rating: number;
  totalReviews: number;
  isActive: boolean;
  cuisineType: string;
  deliveryFee: number;
  estimatedDeliveryTime: number;
  createdAt: string;
  updatedAt: string;
}
