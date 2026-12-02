"use client";
import React, { useEffect, useState } from 'react';
import { colorOptions } from './FeildData';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { Label } from '@/components/ui/label';
import { CategoriesByAudienceType, CategoriesForAllType, Product } from '@/app/utils/interfaces';
import { Textarea } from '@/components/ui/textarea';

type InitialStateType = { message: string, acknowledged: boolean, insertedId?: string, productId?: string};
type Props = {
  categoriesForAll: CategoriesForAllType[];
  initialData?: Product;
  state: InitialStateType;
};

const ConditionPartOfForm = ({categoriesForAll, state, initialData} : Props) => {
  const isEditMode = Boolean(initialData);
  
  const [targetAudience, setTargetAudience] = useState<string>(initialData?.targetAudience || "");
  const [selectedCategory, setSelectedCategory] = useState(initialData?.categorySlug || "");
  const [selectedColors, setSelectedColors] = useState<string[]>(initialData?.color || []);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(initialData?.size || []);
  console.log(selectedSizes);

    // useEffect(() => {setSelectedSizes([])}, [targetAudience, selectedCategory])
    
    const category = categoriesForAll?.find(category => category?.targetAudience === targetAudience)?.[targetAudience as keyof CategoriesForAllType] as CategoriesByAudienceType[];
    let sizes;
    if ( ["shirts", "t-shirts", "tops", "stylish-shirt-gowns"].includes(selectedCategory) ) {
      sizes = ["S", "M", "L", "XL", "XXL"];
    }
    else if ( ["panjabis", "pant", "trousers-and-t-shirts", "3-piece-sets"].includes( selectedCategory ) ) {
      sizes = ["28", "30", "32", "34", "36"];
    }
    else if (["sarees", "burqas"].includes(selectedCategory)) {
      sizes = ["Standard", "Free Size"];
    }
    else if (["bags", "watches"].includes(selectedCategory)) {
      sizes = [];
    }
    // if (["tops", "boys", "girls"].includes(selectedCategory)) {
    //   sizes = ["1Y", "2Y", "3Y", "4Y", "5Y", "6Y", "7Y", "8Y", "9Y", "10Y"];
    
    // clear states after an operation whatever success or failed
    useEffect(() => {
      if (state?.acknowledged && !state?.message && !isEditMode) {
        setTargetAudience("");
        setSelectedCategory("");
        setSelectedColors([]);
        setSelectedSizes([]);
      }
    }, [state, isEditMode]);

    return (
        <>
          {/* Target Audience */}
          <div className="space-y-2 mb-2">
            <Label htmlFor="targetAudience">Audience</Label>
            <Select name="targetAudience" value={targetAudience ?? ""}  
            onValueChange={(e) => {setTargetAudience(e); setSelectedCategory(""); setSelectedSizes([])}}>
              <SelectTrigger className="w-full border-slate-500">
               <SelectValue placeholder="Select an Audience" />
              </SelectTrigger>
              <SelectContent >
                {["men", "women", "kids", "accessories"]?.map((single, i) =>(
                  <SelectItem key={i} value={single}>{single}</SelectItem>
                ))}
            </SelectContent>
           </Select>
          </div>

          {/* Product Category */}
          <div className="space-y-2 mb-2">
            <Label htmlFor="categorySlug">Category</Label>
            <Select name="categorySlug" value={selectedCategory} disabled={!targetAudience} 
            onValueChange={(e) => {setSelectedCategory(e); setSelectedSizes([]);}}>
              <SelectTrigger className={`w-full ${targetAudience ? "border-slate-500" : "border-slate-300"}`}>
               <SelectValue placeholder="Select product category" />
              </SelectTrigger>
              <SelectContent >
               <SelectGroup>
                {
                  category?.map((single, i) =>(
                    <SelectItem key={i} value={single?.categorySlug}>{single?.categoryTitle}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
           </Select>
          </div>

          {/* Product Size */}
          {
          targetAudience != "accessories" &&
            <div className="space-y-2 mb-2">
              <Label htmlFor="size">Size</Label>
              <input 
                type="hidden" 
                name="size" 
                value={JSON.stringify(selectedSizes)} 
               />
              <Combobox
                items={sizes}
                multiple
                value={selectedSizes}
                onValueChange={setSelectedSizes}
              >
                <ComboboxInput
                  placeholder={
                    selectedSizes.length > 0 ? selectedSizes.join(", ") : "Select Sizes"
                  }
                  disabled={!selectedCategory}
                  className={`${selectedCategory ? "border-slate-500" : "border-slate-300 cursor-not-allowed"}`}
                />
                <ComboboxContent>
                  <ComboboxList className="space-y-1 space-x-2 py-3 px-2 grid grid-cols-2 lg:grid-cols-3 gap-y-1 gap-x-2">
                    {(size, id) => (
                      <ComboboxItem
                        key={id}
                        value={size}
                        className="flex items-center py-0 rounded bg-slate-200 hover:bg-slate-300! whitespace-nowrap"
                      >
                      {size}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          }

          {/* Colors field */}
          <div className="space-y-2 mb-2">
          <Label htmlFor="color">Colors</Label>
          <input 
            type="hidden" 
            name="color" 
            value={JSON.stringify(selectedColors)} 
          />
          <Combobox
            items={colorOptions}
            multiple
            value={selectedColors}
            onValueChange={setSelectedColors}
          >
            <ComboboxInput
              placeholder={
                selectedColors.length > 0 ? selectedColors.join(", ") : "Select colors"
              }
              className='border-slate-500'
            />
            <ComboboxContent>
             <ComboboxList className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1">
                {(color) => (
                  <ComboboxItem
                    key={color?.name}
                    value={color?.name}
                    className={`text-base flex items-center w-full py-0 rounded ${color?.bg} ${color?.hbg} ${color?.name === "White" ? "text-black" : "text-white hover:text-white!"}`}
                  >
                  {color?.name}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          </div>

          {/* Product Description */}
          <div className="space-y-2 mb-2">
            <Label htmlFor="description">Description</Label>
            <Textarea name="description" defaultValue={initialData?.description || ""} id="description" placeholder="Product Description" className='border-slate-500' />
          </div>
        </>
    );
};

export default ConditionPartOfForm;