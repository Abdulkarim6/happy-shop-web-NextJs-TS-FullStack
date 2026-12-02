import { CategoriesForAllType } from '@/app/utils/interfaces';
import UnConditionPartOfForm from '../../shared/FormOfProductFields/UnConditionPartOfForm';
import ProductFormWrapper from '../../shared/FormOfProductFields/ProductFormWrapper';

const AddProduct = ({categoriesForAll}:{categoriesForAll : CategoriesForAllType[]}) => {
    
    return (
        <div className='w-full md:w-[700px] mx-auto'>
          <h2 className='inline-block w-fit text-xl md:text-2xl font-semibold items-center mb-7 md:mb-10'> 🧍‍♂️ <span  className="bg-linear-to-r from-sky-800 via-pink-600 to-blue-600 bg-clip-text text-transparent">Add your product information</span> </h2>
            <ProductFormWrapper categoriesForAll={categoriesForAll}>
              {/* Fields passed as child of wrapper */}
               <UnConditionPartOfForm/>

            </ProductFormWrapper>
        </div>
    );
};

export default AddProduct;