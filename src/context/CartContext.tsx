import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD'; product: Product; size: string }
  | { type: 'REMOVE'; productId: number; size: string }
  | { type: 'OPEN' }
  | { type: 'CLOSE' };

interface CartContextValue extends CartState {
  dispatch: React.Dispatch<CartAction>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.findIndex(
        i => i.product.id === action.product.id && i.size === action.size
      );
      if (existing >= 0) {
        const items = [...state.items];
        items[existing] = { ...items[existing], quantity: items[existing].quantity + 1 };
        return { ...state, items, isOpen: true };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, size: action.size, quantity: 1 }],
        isOpen: true,
      };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => !(i.product.id === action.productId && i.size === action.size)) };
    case 'OPEN':  return { ...state, isOpen: true  };
    case 'CLOSE': return { ...state, isOpen: false };
    default: return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });
  const total = state.items.reduce((s, i) => s + i.product.priceNum * i.quantity, 0);
  const itemCount = state.items.reduce((s, i) => s + i.quantity, 0);
  return (
    <CartContext.Provider value={{ ...state, dispatch, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}
