"use client"
import { addProduct } from '@/app/actions/addProduct';
import { Spinner } from '@/components/ui/spinner';
import Form from 'next/form';
import React, { useActionState } from 'react';
import {CategoriesForAllType } from '@/app/utils/interfaces';
import ConditionPartOfForm from '../../shared/FormOfProductFields/ConditionPartOfForm';

interface WrapperProps {
  children: React.ReactNode;
  categoriesForAll: CategoriesForAllType[];
}

const ProductAddFormWrapper = ({children, categoriesForAll} : WrapperProps) => {
    const initialState = { message: "", acknowledged: false, insertedId: "" };
    const [state, action, isPending] = useActionState(addProduct, initialState);
    console.log(state, isPending);
    
    return (
      <Form action={action}>
        <div className="grid grid-cols-1 md:grid-cols-2 space-x-5">
          {/* UnConditionPartOfForm came as children*/}
          {children}
          
          <ConditionPartOfForm categoriesForAll={categoriesForAll}/>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="block hover:bg-sky-600 bg-sky-500 mx-auto p-2 rounded w-[300px] text-lg font-medium mt-5"
        >
          {isPending ? (
            <span className="flex justify-center items-center">
              <Spinner className="size-4" />
              submitting...
            </span>
          ) : (
            "SUBMIT"
          )}
        </button>
      </Form>
    );
};

export default ProductAddFormWrapper;