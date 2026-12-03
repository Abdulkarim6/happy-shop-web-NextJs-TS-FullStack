import CheckoutClient from '@/app/bag-checkoutComponents/CheckoutClient';
import { AddressType } from '@/app/utils/interfaces';
import { loadAddress } from '@/lib/data/loadAddress';

const page = async() => {

   const [addressesResult] = await Promise.allSettled([
     loadAddress(),
   ]);

   const addresses = addressesResult.status === "fulfilled" ? addressesResult.value as AddressType[] : [];
   
    return (
        <CheckoutClient addresses={addresses} />
    );
};

export default page;