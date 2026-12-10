'use client'
import React, { createContext, useContext, useState } from 'react';
type StateType = {
  query: string;
  setQuery:React.Dispatch<React.SetStateAction<string>>;
};
export const UsersContext = createContext<StateType | undefined>(undefined);

export const UsersContextProvider = ({children}:{children : React.ReactNode}) => {
    const [query, setQuery] = useState<string>("");

    return (
        <UsersContext.Provider value={{query, setQuery}}>
           {children}
        </UsersContext.Provider>
    );
};

export const useUsersContext = () => {
    const context = useContext(UsersContext);

    if (!context) {
      throw new Error(
        "useUsersPageStates must be used within UsersPageStatesProvider"
      );
    }
    
    return context;
}