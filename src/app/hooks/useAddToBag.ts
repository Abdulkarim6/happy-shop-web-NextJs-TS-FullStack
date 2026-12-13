"use client";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Product, Toast } from "@/app/utils/interfaces";
import { addToBag } from "../actions/addProductToBag";
import { useCart } from "./useCart";

type OrderResponseType = {
  success: boolean;
  message?: string;
  error?: string;
};

export const useAddToBag = () => {
  const { refreshCart } = useCart();
  const [sizeError, setSizeError] = useState("");
  const [quantityError, setQuantityError] = useState("");
  const [addToBagProcessing, setAddToBagProcessing] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const handleAddToBag = async ( product: Product, selectedSizeOfProduct: string, orderQuantity: number ) => {
    if (!selectedSizeOfProduct) {
      setSizeError("select a size");
      return;
    }
    setSizeError("");

    if (orderQuantity > product.inStock) {
      setQuantityError(`Available Qty: ${product.inStock}`);
      return;
    }
    setQuantityError("");

    setAddToBagProcessing(true);
    try {
      const payload = {
        productId: product?._id as string,
        productImg: product?.image,
        productQuantity: orderQuantity,
        productQsize: selectedSizeOfProduct,
      };

      const res = (await addToBag(payload)) as OrderResponseType;

      if (res?.success) {
        await refreshCart();
        Toast.fire({
          icon: "success",
          title: res?.message || "Added to bag!",
        });
      } else if (res?.error === "UNAUTHORIZED") {
        Toast.fire({
          icon: "error",
          title: res.error,
        });
        router.push(
          `/account/auth?mode=login&callbackUrl=${encodeURIComponent(pathname)}`
        );
      } else {
        Toast.fire({
          icon: "error",
          title: res?.error || "Failed to add to the Bag",
        });
      }
      
    } catch (error) {
      Toast.fire({
        icon: "error",
        title: "Something went wrong!",
      });
    } finally {
      setAddToBagProcessing(false);
    }
  };

  return {
    handleAddToBag,
    sizeError,
    quantityError,
    addToBagProcessing,
  };
};
