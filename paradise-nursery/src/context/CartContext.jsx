
import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); 

  const addToCart = (plant) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.plant.id === plant.id);
      if (existing) {
        return prev.map((i) =>
          i.plant.id === plant.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { plant, quantity: 1 }];
    });
  };

  const updateQuantity = (plantId, newQty) => {
    setItems((prev) => {
      if (newQty <= 0) {
        return prev.filter((i) => i.plant.id !== plantId);
      }
      return prev.map((i) =>
        i.plant.id === plantId ? { ...i, quantity: newQty } : i
      );
    });
  };

  const removeFromCart = (plantId) => {
    setItems((prev) => prev.filter((i) => i.plant.id !== plantId));
  };

  const totals = useMemo(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce(
      (sum, i) => sum + i.quantity * i.plant.price,
      0
    );
    return { totalItems, totalPrice };
  }, [items]);

  return (
    <CartContext.Provider
      value={{ items, addToCart, updateQuantity, removeFromCart, totals }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
