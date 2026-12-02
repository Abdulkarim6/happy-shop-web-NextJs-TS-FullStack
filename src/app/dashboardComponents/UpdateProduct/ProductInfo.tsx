import Image from 'next/image';
import React from 'react';
import DateTime from './DateTime';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/data/getProductById';

const ProductInfo = async({productid}:{productid:string}) => {
    const product = await getProductById(productid);

    if (!product) {
      notFound();
    }
  
    return (
    <div className='px-2 md:px-24 rounded-none pt-3 md:pt-5 w-full'>
      <div className="flex flex-col md:flex-row justify-around gap-3 w-full">
        <div className="w-full md:w-1/2">
          {product?.image && (
            <Image
              alt="product" quality={90} src={product.image}
              height={800} width={500} priority
            />
          )}
        </div>

        <div className="w-full md:w-1/2">
          <div className="py-5 px-1">
            <h2 className="text-2xl">{product?.productName}</h2>
            <h4 className="text-lg my-3">TK {product?.price}.00</h4>
            <div className="inline-flex w-full my-2 gap-x-2 items-center">
              <p className="">Size:</p>
              {product?.size?.map((s: string) => <span key={s} className='border border-black px-1 py-0.5 rounded'>{s}</span>)}
            </div>
            <div className="inline-flex w-full my-2 gap-x-2 items-center">
              <p className="">Colors:</p>
              {product?.color?.map((c: string) => <span key={c} className='border border-black px-1 py-0.5 rounded'>{c}</span>)}
            </div>
            <div className="mt-3 mb-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
              <span>Product Code</span>
              <span>{product?._id?.slice(0, 6)}</span>
            </div>
            <div className="my-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
              <span>Brand</span>
              <span>{product?.brand}</span>
            </div>
            <div className="my-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
              <span>Stock</span>
              <span>{product?.inStock ? product?.inStock  : "Out of Stock"}</span>
            </div>
            <div className="px-1 inline-flex w-full my-2 gap-x-2 items-center border-solid border-b-1 border-gray-500">
              <span>Description:</span>
              <span>{product?.description}</span>
            </div>
            {
            product?.rating &&
            <div className="my-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
              <span>Rating:</span>
              <span>{product?.rating}</span>
            </div>
            }

            <p className="my-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
             Category:{` `+ product?.categorySlug}
            </p>

            <p className="my-5 px-1 flex justify-between items-center border-solid border-b-1 border-gray-500">
              Audience:{` `+ product?.targetAudience}
            </p>


            <DateTime date={product?.DateAdded?.toString() as string}/>
          </div>
        </div>
      </div>
    </div>
    );
};

export default ProductInfo;