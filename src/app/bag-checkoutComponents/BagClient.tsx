"use client";
import React, { useState } from "react";
import { OrderedDataype, Toast } from "../utils/interfaces";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { updateOrderQuantity } from "../actions/checkoutActions";
import { deleteOrder } from "../actions/deleteOrder";
import { Spinner } from "@/components/ui/spinner";
import { useCart } from "../hooks/useCart";
import Loader from "../shared/Loader/Loader";
import Link from "next/link";

const BagClient = () => {
    const {myOrders, isLoading, refreshCart} = useCart();
    const [isDeleteOrder, setIsDeleteOrder] = useState<{ isPending: boolean; productId: string; }>({ isPending: false, productId: "", });
    const [changingOrderQuan, setChangingOrderQuan] = useState<{orderId: string, status: boolean}>({orderId: "", status: false})
     
    const handleChangeOrderedQuantity = async (order: OrderedDataype, newOrderQuantity:number) =>{
      setChangingOrderQuan({orderId: order._id as string, status: true});
      const res = await updateOrderQuantity(order._id as string, newOrderQuantity);

      if(res.success){
       Toast.fire({ icon: "success", title: res.message, });
       await refreshCart();
      }
      setChangingOrderQuan({orderId: order._id as string, status: false});
    };
 
    const subTotal = myOrders.reduce((acc, item) =>
      acc + (Number(item.productPrice) * (item.productQuantity)), 0
    );

    const handleDeleteOrder = async (order: OrderedDataype) => {
      setIsDeleteOrder({ isPending: true, productId: order?.productId });
      const data = await deleteOrder(order);
      if (data?.acknowledged) {
        await refreshCart();
        Toast.fire({ icon: "success", title: "Succesfully delete the order", });
        setIsDeleteOrder({ isPending: false, productId: "" });
      } else {
        Toast.fire({ icon: "error", title: "Faild to delete", });
        setIsDeleteOrder({ isPending: false, productId: "" });
      }
    };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2">
        <h2 className="text-lg font-medium mb-4">Orders</h2>
        <div className="bg-white border border-gray-200 md:p-5 relative mb-6">
          {
          isLoading ? 
          <Loader/>
          :
          !myOrders.length ?
          <h2 className="text-lg font-medium mb-4">Your cart is empty</h2>
          :
          myOrders?.map((order: OrderedDataype, i) => {
            const currentQty = order.productQuantity;
            const itemTotal = Number(order.productPrice) * currentQty;

            return (
              <div key={i} className="w-full flex md:gap-5 mb-5">
                <div className="w-8 h-8 m-0.5 p-0.5 border-2 border-solid border-red-500 hover:bg-red-200 rounded cursor-pointer">
                {isDeleteOrder &&
                    isDeleteOrder?.productId === order?.productId ? (
                      <Spinner className="!size-[30px] text-red-700" />
                    ) : (
                      <Trash2
                        onClick={() => handleDeleteOrder(order)}
                        size={25} color="#e70808"
                      />
                )}
                </div>
                <div className="flex gap-1 md:gap-5">
                  <Image
                    alt={order?.productName}
                    src={order?.productImg}
                    width={200} 
                    height={250}
                    className="w-[100px] h-auto md:w-[200px] object-cover rounded-md flex-shrink-0"
                  />

                  <div className="w-full flex-row">
                    <h3 className="text-sm md:text-base md:font-medium text-gray-900">
                      {order?.productName}
                    </h3>
                    <div className="flex flex-row md:flex-col gap-5 items-center md:items-start">
                      <p className="text-gray-500 text-sm mt-1 md:mb-4">
                        size: {order?.productQsize}
                      </p>
                      <p className="text-gray-600 font-semibold md:mb-4">
                        Price: {order?.productPrice}
                      </p>
                    </div>

                    <div className="flex items-center border border-gray-300 w-max mb-4">
                      <button
                        disabled={changingOrderQuan?.orderId === order._id && changingOrderQuan.status === true}
                        onClick={() => handleChangeOrderedQuantity(order, Math.max(1, currentQty - 1)) }
                        className="px-2 py-1 hover:bg-gray-100 border-r"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        key={currentQty}
                        type="number"
                        min={1}
                        defaultValue={currentQty}
                        onBlur={(e) => {
                          const qty = Number(e.target.value);
                          if (qty >= 1 && qty !== currentQty && qty < 100) {
                            handleChangeOrderedQuantity(order, qty);
                          } else {
                            e.target.value = String(currentQty);
                          }
                        }}
                        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                        className="w-14 text-center font-semibold focus:outline-none"
                      />
                      <button
                        disabled={changingOrderQuan?.orderId === order._id && changingOrderQuan.status === true}
                        onClick={() => handleChangeOrderedQuantity(order, Math.min(99, currentQty + 1))}
                        className="px-2 py-1 hover:bg-gray-100 border-l"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <p className="text-gray-500 text-sm">
                      Total Tk: <strong className="text-gray-800">{itemTotal}</strong>
                    </p>
                  </div>
                </div>
              </div>
            )})}
        </div>
      </div>

      <div className="lg:col-span-1">
        <h2 className="text-lg font-medium mb-4">Order Summary</h2>

        <div className="bg-transparent">
          <div className="flex justify-between items-center text-sm font-medium mb-6">
            <span>Subtotal :</span>
            <span className="text-lg">TK: {subTotal}</span>
          </div>

          {/* <button className="w-full bg-black text-white py-3 px-4 text-sm font-medium text-left mb-4 hover:bg-gray-800 transition">
            Add a note to your order
          </button> */}

          <p className="text-sm text-gray-500 italic mb-4 leading-relaxed">
            Shipping, taxes, and discounts will be calculated at checkout.
          </p>
          <Link
           href="/checkout"
           className="w-full inline-block bg-black text-white py-3.5 px-4 text-sm font-medium mb-3 hover:bg-gray-800 transition uppercase tracking-wide text-center">
            Proceed to Checkout
          </Link>

        </div>
      </div>
    </div>
  );
};

export default BagClient;
