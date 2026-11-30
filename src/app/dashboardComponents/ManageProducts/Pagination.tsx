import { getProductsToManage } from '@/app/utils/products';
import React from 'react';
import PaginationClient from './PaginationClient';

type Argu = {
  currentPage: number;
  limit: number;
  targetAudience: string;
  categorySlug: string;
};

const Pagination = async({argu}:{argu: Argu}) => {
  const {currentPage, totalPages} = await getProductsToManage(argu);

  return <PaginationClient currentPage={currentPage} totalPages={totalPages} />;
};

export default Pagination;