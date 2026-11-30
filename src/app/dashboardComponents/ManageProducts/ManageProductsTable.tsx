import { getProductsToManage } from '@/app/utils/products';
import ProductsTableClient from './ProductsTableClient';

type Argu = {
  currentPage: number;
  limit: number;
  targetAudience: string;
  categorySlug: string;
};

const ManageProductsTable = async({argu}:{argu: Argu}) => {
  const {products} = await getProductsToManage(argu);

  return <ProductsTableClient products={products} />;
};

export default ManageProductsTable;