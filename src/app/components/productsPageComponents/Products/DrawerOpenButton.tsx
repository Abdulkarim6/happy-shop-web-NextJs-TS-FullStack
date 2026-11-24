'use client'
import { useProductsPageStates } from '@/app/contexts/productsPageStatesContext/ProductsPageStatesContext';
import { Button } from '@/components/ui/button';
import { ListFilter } from 'lucide-react';
import React from 'react';

const DrawerOpenButton = () => {
    const { productFilterNavForMobile,setProductFilterNavForMobile} = useProductsPageStates();
    return (
        <Button type="button" variant="secondary" className="flex items-center" onClick={() => setProductFilterNavForMobile(!productFilterNavForMobile)}>
        <span className="text-base font-medium">FILTERS:</span><span className=""><ListFilter /></span>
        </Button>
    );
};

export default DrawerOpenButton;