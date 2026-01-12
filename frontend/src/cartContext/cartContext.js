import React, { createContext, useContext } from "react";

const Cartcontext = createContext();

export const CartProvider = ({ children }) => {
  return (
    <Cartcontext.Provider value={{ totalItems: 0 }}>
      {children}
    </Cartcontext.Provider>
  );
};

export const useCart = () => useContext(Cartcontext);
