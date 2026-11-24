'use client'
import { useProductsPageStates } from "@/app/contexts/productsPageStatesContext/ProductsPageStatesContext";
import { Button } from "@/components/ui/button";
import { Delete, ListFilter, Menu, Minus, Plus, Ruler, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";

type filterAreaKey = "price" | "size" | "inStock" | "color";
type GroupPropsTypes = {
  decodedParams : string[];
};

const ProductsClientAsideNav = ({decodedParams} : GroupPropsTypes) => {
    const[targetAudience, categorySlug] = decodedParams;
    const urlPathe = decodedParams.join("/");
    const [quantityOfSizes, setQuantityOfSizes] = useState<{ _id: string, quantity: number }[]>([]); 
    
    // state of filters values
     const { productFilterNavForMobile,
        setProductFilterNavForMobile,
        filterByProductSize,
        setFilterByProductSize,
        filterByProductprice,
        setFilterByProductprice,
        filterByProductColors,
        setFilterByProductColors,
        filterProductIsStock,
        setFilterProductIsStock} = useProductsPageStates();
    
    // Loads quantity of products based on size
    useEffect(() => {
       fetch(`/api/getQuantityOfItemsForEachSizes?categorySlug=${categorySlug}&targetAudience=${targetAudience}`,{ cache:"no-store" })
       .then((res) => res.json())
       .then((data) => setQuantityOfSizes(data))
       .catch((err) => console.log("err", err));
    },[categorySlug, targetAudience])


    // clear filter values from state with one click or specific value click
    const handleRemoveFilterOption = (actionFor: string, option : string ) => {
          if(actionFor === "sizes"){
            setFilterByProductSize(prev => prev.filter(s => s != option));
          }else if(actionFor === "price"){
            setFilterByProductprice(0);
          }else if(actionFor === "colors"){
            setFilterByProductColors(prev => prev.filter(c => c != option));
          }else if(actionFor === "inStock"){
            setFilterProductIsStock(!filterProductIsStock);
          }
          
          if (actionFor === "clearAll") {
            setFilterByProductSize([]);
            setFilterByProductprice(0);
            setFilterByProductColors([]);
            setFilterProductIsStock(false);  
          }
    };

    const hasFilter = filterByProductprice > 0 || filterByProductColors.length > 0 || filterByProductSize.length > 0 || Boolean(filterProductIsStock);

     const [filterArea, setFilterArea] = useState<Record<filterAreaKey, boolean>>({
      price:true, size:true, inStock:false, color:true
    });

     //close and open dynamicly filter area for different filter section
    const filterArea_IconToggle = (areaFor: filterAreaKey) => {
      const current = filterArea[areaFor]; // true or false

      setTimeout(() => {
        setFilterArea((prev) => ({...prev, [areaFor] : !current}));
      }, 250);
    };

    // set and remove in state sizes 
    const handleSizeChange = (size:string) =>{
      setFilterByProductSize(prev =>
          prev.includes(size) ? prev.filter(s => s != size) : [...prev, size]
      )}
     // set and remove in state colors
    const handleColorChange = (color:string) =>{
      setFilterByProductColors(prev =>
          prev.includes(color) ? prev.filter(s => s != color) : [...prev, color]
      )};

      const colorsArr = [
      { name: "Black", colorIcon: "bg-black" }, { name: "Red", colorIcon: "bg-red-500" },
      { name: "Green", colorIcon: "bg-green-500" }, { name: "Yellow", colorIcon: "bg-yellow-500" },
      { name: "White", colorIcon: "bg-white" }, { name: "Blue", colorIcon: "bg-blue-500" },
      { name: "Sky ", colorIcon: "bg-sky-500" }, { name: "Orange", colorIcon: "bg-orange-500" },
      { name: "Gray", colorIcon: "bg-gray-500" }, { name: "Slate", colorIcon: "bg-slate-500" },
      { name: "Maroon", colorIcon: "bg-red-900" }, { name: "Purpal", colorIcon: "bg-purple-500" }
    ];


    return (
        <>
         <div
            className={`fixed md:sticky top-11 pb-2 left-0 z-40 
              w-3/5 md:w-1/5 
              h-screen md:h-fit md:max-h-[calc(100vh-70px)] 
              overflow-y-auto
              bg-red-500 p-3 transform transition-transform duration-300 ease-in-out
              ${productFilterNavForMobile ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
          >
            <div className="hidden md:block">
              <h4 className="flex items-center border-b-2 border-gray-300" >
              <ListFilter size={18} /> <span className="text-xl font-bold ml-2"> FILTER BY </span>
              </h4>
            </div>
            
            {/*-------- Clear values of filter section ---------*/}
            <div className="w-full border-b-2 border-gray-300">
              {hasFilter &&
                <Button variant="ghost" buttonSize="sm" className="flex items-center" 
                onClick={() => handleRemoveFilterOption("clearAll", "")}
                >
                  <Trash2 size={18} /> <span className="text-base font-medium">CLEAR ALL </span>
                </Button>
               } 
              {/* price filter option remove from state*/}
              <div className="w-full flex flex-row items-center gap-1">
                {
                  (filterByProductprice > 0) && 
                <span onClick={() => handleRemoveFilterOption("price", "")}
                   className="flex items-center gap-1 border border-gray-50
                   hover:border-black rounded-2xl p-1 text-sm cursor-pointer">200TK - {filterByProductprice}TK <X className="size-3"/></span>
                }
              </div>
             
              {/* sizes filter options remove from state*/}
              <div className="w-full flex flex-row items-center gap-1">
                {
                  filterByProductSize && filterByProductSize.map((size, id) =>
                  <span key={id} onClick={() => handleRemoveFilterOption("sizes", size)}
                   className="flex items-center gap-1 border border-gray-50 hover:border-black rounded-2xl p-1 text-sm cursor-pointer">{size} <X className="size-3"/></span>
                  )
                }
              </div>
              {/* inStock filter options remove from state*/}
              <div className="w-full flex flex-row items-center gap-1">
                {
                  filterProductIsStock && 
                  <span onClick={() => handleRemoveFilterOption("inStock", "false")}
                   className="flex items-center gap-1 border border-gray-50 hover:border-black rounded-2xl p-1 text-sm cursor-pointer">In Stock <X className="size-3"/></span>
                }
              </div>
              {/* color filter options remove from state*/}
              <div className="w-full grid grid-cols-3 items-center gap-1">
                {
                  filterByProductColors && filterByProductColors.map((color, id) =>
                  <span key={id} onClick={() => handleRemoveFilterOption("colors", color)}
                   className="flex items-center gap-1 border border-gray-50 hover:border-black rounded-2xl p-1 text-sm cursor-pointer">{color} <X className="size-3"/></span>
                 )
                }
              </div>
            </div>

            {/*-------- Price based filter section ----------*/}
            <div className="my-5">
              <Button onClick={() => filterArea_IconToggle("price")} variant="ghost" buttonSize="sm" className="w-full relative flex items-center justify-between text-lg font-medium"> 
                <span className="flex items-center gap-2 text-lg font-medium">৳<span>PRICE</span></span> 
               
                <Minus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.price ? "rotate-0 opacity-100" : "rotate-180 opacity-0" }`} />
                  <Plus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.price ? "-rotate-180 opacity-0" : "rotate-0 opacity-100" }`} />
              </Button>
              
              <div className={`w-full relative overflow-hidden transition-all ease-in-out duration-700
              ${filterArea.price ? "max-h-lvh" : "max-h-0"}`}>
                <div className="bg-slate-100 p-5 w-full">
                  <label className="flex justify-evenly items-center">TK {filterByProductprice ? filterByProductprice : "200"} -<span>TK 1500</span></label> 
                  <input type="range" min="200" max="1500" className="w-full" step="10" value={filterByProductprice ? filterByProductprice : "1500"}
                  onChange={(e) => setFilterByProductprice(parseInt(e.target.value))}
                  />
                </div>
              </div>
            </div>

           {/* size based filter section */}
            {
            !urlPathe.startsWith("accessories/") &&

            <div className="my-5">
              <Button onClick={() => filterArea_IconToggle("size")} variant="ghost" buttonSize="sm" className="w-full relative flex items-center justify-between text-lg font-medium">
                 <span className="flex items-center gap-2" ><Ruler />SIZE</span>
                  <Minus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.size ? "rotate-0 opacity-100" : "rotate-180 opacity-0" }`} />
                  <Plus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.size ? "-rotate-180 opacity-0" : "rotate-0 opacity-100" }`} />
              </Button>
              <div className={`w-full relative overflow-hidden transition-all ease-in-out duration-700
                             ${filterArea?.size ? "max-h-lvh" : "max-h-0"}`}>
                <div className="bg-slate-100 p-5">
                  {
                   quantityOfSizes?.map(size =>(
                        <label key={size?._id} className="flex items-center gap-2 cursor-pointer">
                         <input 
                         type="checkbox" checked={filterByProductSize.includes(size?._id)}
                         onChange={() => handleSizeChange(size?._id)}
                         />
                         {size?._id} <span className="text-sm">({size?.quantity}P)</span>
                        </label>
                     ))
                  }
                </div>
              </div>
            </div>
            }
  
            {/* AVAILABILITY based filter section */}
            <div className="my-5">
              <Button onClick={() => filterArea_IconToggle("inStock")} variant="ghost" buttonSize="sm" className="w-full relative flex items-center justify-between text-lg font-medium">
                 <span className="flex items-center gap-2" ><Menu />AVAILABILITY</span>
                  <Minus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.inStock ? "rotate-0 opacity-100" : "rotate-180 opacity-0" }`} />
                  <Plus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.inStock ? "-rotate-180 opacity-0" : "rotate-0 opacity-100" }`} />
              </Button>
              <div className={`w-full relative overflow-hidden transition-all ease-in-out duration-700
                             ${filterArea?.inStock ? "max-h-lvh" : "max-h-0"}`}>
                <div className="bg-slate-100 p-5">
                  <label className="flex items-center gap-2">
                    <input 
                     type="checkbox" checked={filterProductIsStock}
                     onChange={() => setFilterProductIsStock(!filterProductIsStock)}
                    />
                     IN STOCK
                  </label>
                </div>
              </div>
            </div>
            
            {/* color based filter section */}
            <div className="my-5">
              <Button onClick={() => filterArea_IconToggle("color")} variant="ghost" buttonSize="sm" className="w-full relative flex items-center justify-between text-lg font-medium">
                 <span className="flex items-center gap-2" ><Menu />COLOR</span>
                  <Minus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.color ? "rotate-0 opacity-100" : "rotate-180 opacity-0" }`} />
                  <Plus className={`absolute right-0 transition-all duration-300 ${
                      filterArea.color ? "-rotate-180 opacity-0" : "rotate-0 opacity-100" }`} />
              </Button>
              <div className={`w-full relative overflow-hidden transition-all ease-in-out duration-700
                       ${filterArea?.color ? "max-h-lvh" : "max-h-0"}`}>
                <div className="bg-slate-100 grid lg:grid-cols-2 gap-2 p-5">
                  {colorsArr.map(color => (
                   <div key={color?.name}>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox" className="hidden"
                          onChange={() => handleColorChange(color?.name)}
                        />
                        <span className={`h-5 w-5 rounded-full border ${color?.colorIcon}`}></span>
                        <span className={`${filterByProductColors.includes(color?.name) && "text-blue-500"}`}>{color?.name}</span>
                    </label>
                   </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
          
          {/* Overlay effect during open side nav for mobile view */}
         {
          productFilterNavForMobile &&
          <div onClick={() => setProductFilterNavForMobile(false)}
           className="fixed md:hidden inset-0 bg-black/40 z-20"
          >
            <Delete size={30} className="absolute text-white top-14 right-2"/>
          </div>
         }   
        </>
    );
};

export default ProductsClientAsideNav;