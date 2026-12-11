import Image from 'next/image';
import React from 'react';
import { OrderedDataype } from '../utils/interfaces';
import Link from 'next/link';

const CheckOutProducts = ({myOrders} : {myOrders: OrderedDataype[]}) => {
    return (
         <div className="">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-lg font-medium my-2">Your Orders</h2>
            <Link href="/bag" className="underline text-blue-500">
              View bag
            </Link>
          </div>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 bg-white border border-gray-200 p-5 relative md:mb-6">
            {!myOrders.length ? (
              <h2 className="text-lg font-medium mb-4">
                Your cart is empty
              </h2>
            ) : (
              myOrders?.map((order: OrderedDataype) => {
                const currentQty = order.productQuantity || 1;
                const totalPrice = Number(order.productPrice) * currentQty;
                return (
                  <div key={order?.productName} className="flex gap-5 mb-5">
                    <div className="flex gap-5">
                      <Image
                        alt={order?.productName}
                        src={order?.productImg}
                        height={50}
                        width={100}
                        style={{height:"auto", width:"auto"}}
                      />
                      <div className="flex-grow">
                        <h3 className="text-base font-medium text-gray-900"> {order?.productName} </h3>
                        <span className="flex gap-5">
                          <p className="text-gray-500 text-sm mt-1 mb-4"> size: {order?.productQsize}</p>
                          <p className="text-gray-500 text-sm mt-1 mb-4"> Quantity:{currentQty} </p>
                        </span>
                        <p className="font-semibold"> Total Tk : <strong className="text-gray-800"> {totalPrice} </strong> </p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
    );
};

export default CheckOutProducts;