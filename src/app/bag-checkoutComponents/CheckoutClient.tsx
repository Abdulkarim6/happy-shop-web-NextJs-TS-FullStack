"use client";
import { useState} from "react";
import { AddressType } from "../utils/interfaces";
import { useCart } from "../hooks/useCart";
import CheckOutProducts from "./CheckOutProducts";
import DeliveryInfo from "./DeliveryInfo";
import CheckOutCart from "./CheckOutCart";

type Props = {
  addresses: AddressType[]
}

const CheckoutClient = ({addresses}: Props) => {
  const { myOrders } = useCart();
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  // const [payButton, setPayButton] = useState<boolean>(false);

  return (
    <div className="bg-gray-50 font-sans">
      <div className="container mx-auto md:p-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
           <DeliveryInfo addresses={addresses} selectedAddress={selectedAddress} setSelectedAddress={setSelectedAddress} />

           <CheckOutProducts myOrders={myOrders} />
          </div>

          <CheckOutCart myOrders={myOrders} selectedAddress={selectedAddress}/>
        </div>
      </div>
    </div>
  );
};

export default CheckoutClient;
