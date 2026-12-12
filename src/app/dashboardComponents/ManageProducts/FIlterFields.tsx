import FIlterFieldsClient from './FilterFieldsClient';
import { getCategories } from '@/lib/data/categories';

const FIlterFields = async() => {
  const categoriesForAll = await getCategories();

  return <FIlterFieldsClient categoriesForAll={categoriesForAll}/>;
};

export default FIlterFields;