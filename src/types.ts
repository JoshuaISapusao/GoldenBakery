export interface Ingredient {
  id: string;
  name: string;
  stock: number;
  unit: string;
  minStock: number;
  cost: number; // Cost per unit
}

export interface Recipe {
  [ingredientName: string]: number;
}

export interface Bread {
  id: string;
  name: string;
  price: number;
  recipe: Recipe;
  image?: string;
  category?: string;
  description?: string;
  dateMade?: string; // YYYY-MM-DD
  expirationDate?: string; // YYYY-MM-DD
  stock: number;
  overheadCost?: number;
  targetMargin?: number;
  taxRate?: number;
}

export interface Sale {
  id: string;
  breadId: string;
  breadName: string;
  quantity: number;
  totalPrice: number;
  timestamp: number;
  date: string; // YYYY-MM-DD format
  ingredientsUsed: { [ingredientName: string]: number };
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: string;
}

export interface CartItem {
  bread: Bread;
  quantity: number;
}

export interface Transaction extends Sale {
  year: number;
  month: number;
  day: number;
}

export interface AnalyticsData {
  totalSalesToday: number;
  totalSalesMonth: number;
  totalSalesYear: number;
  revenueToday: number;
  revenueMonth: number;
  revenueYear: number;
  transactionCount: number;
  lowStockCount: number;
  topSellingBreads: { name: string; quantity: number; revenue: number }[];
}

export interface SalesFilter {
  startDate?: string;
  endDate?: string;
  breadId?: string;
}
