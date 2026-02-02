
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  badge: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderData {
  customer: {
    name: string;
    address: string;
    phone: string;
    notes: string;
  };
  items: CartItem[];
  totalAmount: number;
  timestamp: any;
  status: 'pending' | 'completed';
}
