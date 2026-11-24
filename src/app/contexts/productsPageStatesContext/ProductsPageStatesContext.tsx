"use client";
import { createContext, useContext, useState } from "react";

interface StateType {
  productFilterNavForMobile: boolean;
  setProductFilterNavForMobile: React.Dispatch<React.SetStateAction<boolean>>;
  filterByProductSize: string[];
  setFilterByProductSize: React.Dispatch<React.SetStateAction<string[]>>;
  filterByProductprice: number;
  setFilterByProductprice: React.Dispatch<React.SetStateAction<number>>;
  filterByProductColors: string[];
  setFilterByProductColors: React.Dispatch<React.SetStateAction<string[]>>;
  filterProductIsStock: boolean;
  setFilterProductIsStock: React.Dispatch<React.SetStateAction<boolean>>;
}
// contex
const ProductsPageStatesContext = createContext<StateType | undefined>( undefined );

// contex provider
export const ProductsPageStatesContextProvider = ({ children, }: { children: React.ReactNode; }) => {
  const [filterByProductprice, setFilterByProductprice] = useState<number>(0);
  const [filterByProductSize, setFilterByProductSize] = useState<string[]>([]);
  const [filterProductIsStock, setFilterProductIsStock] = useState<boolean>(false);
  const [productFilterNavForMobile, setProductFilterNavForMobile] = useState<boolean>(false);
  const [filterByProductColors, setFilterByProductColors] = useState<string[]>( [] );
  
  return (
    <ProductsPageStatesContext
      value={{
        productFilterNavForMobile,
        setProductFilterNavForMobile,
        filterByProductSize,
        setFilterByProductSize,
        filterByProductprice,
        setFilterByProductprice,
        filterByProductColors,
        setFilterByProductColors,
        filterProductIsStock,
        setFilterProductIsStock,
      }}
    >
      {children}
    </ProductsPageStatesContext>
  );
};

// custom hook to use values of context
export const useProductsPageStates = () => {
  const context = useContext(ProductsPageStatesContext);
  if (!context) {
    throw new Error(
      "useProductsPageStates must be used within ProductsPageStatesProvider"
    );
  }
  return context;
};
