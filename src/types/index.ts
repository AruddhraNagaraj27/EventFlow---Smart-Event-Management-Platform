export interface User {
  id: string;
  email: string;
  full_name: string;
  created_at: string;
}

export interface Event {
  id: string;
  user_id: string;
  title: string;
  description: string;
  event_date: string;
  event_type: string;
  guest_count: number;
  budget: number;
  spent: number;
  status: 'planning' | 'confirmed' | 'completed' | 'cancelled';
  venue_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Venue {
  id: string;
  name: string;
  description: string;
  capacity: number;
  price_per_hour: number;
  location: string;
  amenities: string[];
  image_url: string;
  available: boolean;
}

export interface FoodItem {
  id: string;
  event_id: string;
  name: string;
  category: string;
  price_per_person: number;
  quantity: number;
  notes?: string;
}

export interface EventExpense {
  id: string;
  event_id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  is_paid: boolean;
}

export interface BudgetCategory {
  category: string;
  allocated: number;
  spent: number;
  remaining: number;
}