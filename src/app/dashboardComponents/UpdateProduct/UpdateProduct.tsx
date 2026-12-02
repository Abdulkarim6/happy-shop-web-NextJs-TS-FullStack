import React from 'react';
// import UpdateProductClient from './UpdateProductClient';
import { getCategories } from '@/app/utils/getCategories';
import { getProductById } from '@/lib/data/getProductById';
import { Product } from '@/app/utils/interfaces';
import ProductFormWrapper from '@/app/shared/FormOfProductFields/ProductFormWrapper';
import UnConditionPartOfForm from '@/app/shared/FormOfProductFields/UnConditionPartOfForm';

const UpdateProduct = async({productid}:{productid:string}) => {
  const [product, categoriesForAll] = await Promise.all([
    getProductById(productid),
    getCategories(),
  ])

    return (
      <ProductFormWrapper categoriesForAll={categoriesForAll} initialData={product as Product}>
        {/* Fields passed as child of wrapper */}
        <UnConditionPartOfForm initialData={product as Product}/>

      </ProductFormWrapper>
    );
};

export default UpdateProduct;