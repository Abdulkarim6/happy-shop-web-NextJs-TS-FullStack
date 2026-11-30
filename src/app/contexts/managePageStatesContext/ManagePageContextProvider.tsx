'use client'
import { useEffect, useState, createContext, useContext } from "react";

interface stateType {
    audience: string;
    setAudience: React.Dispatch<React.SetStateAction<string>>;
    selectedCategorySlug:string;
    setSelectedCategorySlug:React.Dispatch<React.SetStateAction<string>>;
    currentPage:number;
    setCurrentPage:React.Dispatch<React.SetStateAction<number>>;
    totalPage:number;
    setTotalPage:React.Dispatch<React.SetStateAction<number>>;
}
const ManagePageContext = createContext<stateType|undefined>(undefined);

export const ManagePageContextProvider = ({children}:{children:React.ReactNode}) => {
     const [audience, setAudience] = useState("");
     const [selectedCategorySlug, setSelectedCategorySlug] = useState("");
     const [currentPage, setCurrentPage] = useState(1);
     const [totalPage, setTotalPage] = useState(1);

     useEffect(() =>{
      setSelectedCategorySlug("");
      setCurrentPage(1);
    },[audience])
    
    return (
        <ManagePageContext.Provider
        value={{audience, setAudience,selectedCategorySlug,setSelectedCategorySlug,currentPage,setCurrentPage,totalPage,setTotalPage}}
        >
        {children}
        </ManagePageContext.Provider>
    );
};


export const useManagePageContext = () => {
    const context = useContext(ManagePageContext);
    
    if (!context) {
    throw new Error(
      "useManagePageStates must be used within ManagePageStatesProvider"
    );
   }

    return context;
};