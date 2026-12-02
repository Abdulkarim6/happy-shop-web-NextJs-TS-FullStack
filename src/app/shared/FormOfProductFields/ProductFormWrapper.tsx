"use client"
import { addProduct } from '@/app/actions/addProduct';
import { Spinner } from '@/components/ui/spinner';
import React, { useActionState, useEffect } from 'react';
import {CategoriesForAllType, Product, Toast } from '@/app/utils/interfaces';
import ConditionPartOfForm from './ConditionPartOfForm';
import { updateProduct } from '@/app/actions/updateProduct';

interface WrapperProps {
  children: React.ReactNode;
  categoriesForAll: CategoriesForAllType[];
  initialData?: Product;
}

const ProductFormWrapper = ({children, categoriesForAll, initialData} : WrapperProps) => {
   const isEditMode = Boolean(initialData);
   const formAction = initialData ? updateProduct : addProduct;

    const initialState = { message: "", acknowledged: false, insertedId: "" };
    const [state, action, isPending] = useActionState(formAction, initialState);
    // console.log(state, isPending);
    
    useEffect(() => {
      if (!state?.message) return;

      if (state?.acknowledged) {
        Toast.fire({
          icon: "success",
          title: state?.message,
        });
      }
      if (!state?.acknowledged) {
        Toast.fire({
          icon: "error",
          title: state?.message,
        });
      }
    }, [state]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      const formData = new FormData(e.currentTarget);
      const optionalFields = ["ageGroup"];

      for (const [key, value] of formData.entries()) {
        // React/Next.js-এর ইন্টারনাল অ্যাকশন ফিল্ড এবং অপশনাল ফিল্ড বাদ 
        if (key.startsWith("$ACTION") || optionalFields.includes(key)) continue;

        if (value instanceof File) {
          if (!isEditMode && value.size === 0) {
            e.preventDefault();
            Toast.fire({ icon: "error", title: "Please select an image!" });
            return;
          }
          continue; 
        }

        const trimmedValue = value.toString().trim();
        if (!trimmedValue || trimmedValue === "[]") {
          e.preventDefault();
          Toast.fire({ icon: "error", title: `Please fill ${key} input fields!` });
          return;
        }
      }
    };
    
    return (
      <form onSubmit={handleSubmit} action={action}>
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-5">
          {/* UnConditionPartOfForm came as children*/}
          {children}
          
          <ConditionPartOfForm state={state} categoriesForAll={categoriesForAll} initialData={initialData}/>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={isPending} className="block hover:bg-sky-600 bg-sky-500 mx-auto p-2 rounded w-[300px] text-lg font-medium mt-5" >
          {isPending ? (
            <span className="flex justify-center items-center">
              <Spinner className="size-4" />
              submitting...
            </span>
          ) : (
            "SUBMIT"
          )}
        </button>
      </form>
    );
};

export default ProductFormWrapper;