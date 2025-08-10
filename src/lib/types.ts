export type RentalType = 'Villa' | 'Car' | 'Board';

export interface RentalListing {
  id: string;
  name: string;
  type: RentalType;
  pricePerNight: number;
  description: string;
  images: string[];
  features: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: 'rental' | 'add-on';
  rentalId?: string;
  startDate?: Date;
  endDate?: Date;
}
