import { createContext, useContext, useState, useMemo } from "react";

const CheckoutContext = createContext();

export const CheckoutProvider = ({ children }) => {
  const [quantity, setQuantity] = useState(1);

  const PRICE_PER_CHECK = 2.99;

  const discount = useMemo(() => {
    if (quantity >= 50) return 0.33;
    if (quantity >= 20) return 0.20;
    if (quantity >= 10) return 0.10;
    return 0;
  }, [quantity]);

  const total = useMemo(() => {
    return (quantity * PRICE_PER_CHECK * (1 - discount)).toFixed(2);
  }, [quantity, discount]);

  return (
    <CheckoutContext.Provider
      value={{
        quantity,
        setQuantity,
        PRICE_PER_CHECK,
        discount,
        total
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => useContext(CheckoutContext);