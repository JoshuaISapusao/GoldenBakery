import { Ingredient, Bread } from '../types';

export const initialIngredients: Ingredient[] = [
  { id: '1', name: 'Flour', stock: 50, unit: 'kg', minStock: 10 },
  { id: '2', name: 'Sugar', stock: 20, unit: 'kg', minStock: 5 },
  { id: '3', name: 'Butter', stock: 15, unit: 'kg', minStock: 3 },
  { id: '4', name: 'Eggs', stock: 100, unit: 'pcs', minStock: 20 },
  { id: '5', name: 'Yeast', stock: 2, unit: 'kg', minStock: 0.5 },
  { id: '6', name: 'Milk', stock: 10, unit: 'L', minStock: 2 },
  { id: '7', name: 'Salt', stock: 5, unit: 'kg', minStock: 1 },
  { id: '8', name: 'Oil', stock: 8, unit: 'L', minStock: 2 },
];

export const initialBreads: Bread[] = [
  {
    id: '1',
    name: 'Pandesal',
    price: 2.5,
    category: 'Bread',
    description: 'Classic Filipino bread roll, soft and slightly sweet',
    recipe: {
      'Flour': 0.05,
      'Sugar': 0.01,
      'Yeast': 0.002,
      'Salt': 0.001,
      'Oil': 0.005,
    },
  },
  {
    id: '2',
    name: 'Ensaymada',
    price: 15,
    category: 'Pastry',
    description: 'Sweet, buttery pastry topped with sugar and cheese',
    recipe: {
      'Flour': 0.08,
      'Sugar': 0.03,
      'Butter': 0.04,
      'Eggs': 1,
      'Yeast': 0.003,
      'Milk': 0.02,
    },
  },
  {
    id: '3',
    name: 'Spanish Bread',
    price: 5,
    category: 'Bread',
    description: 'Soft bread roll with sweet breadcrumb filling',
    recipe: {
      'Flour': 0.06,
      'Sugar': 0.025,
      'Butter': 0.02,
      'Yeast': 0.002,
      'Milk': 0.015,
    },
  },
  {
    id: '4',
    name: 'Cheese Bread',
    price: 8,
    category: 'Bread',
    description: 'Savory bread filled with melted cheese',
    recipe: {
      'Flour': 0.07,
      'Sugar': 0.015,
      'Butter': 0.025,
      'Eggs': 0.5,
      'Yeast': 0.002,
      'Milk': 0.01,
    },
  },
];
