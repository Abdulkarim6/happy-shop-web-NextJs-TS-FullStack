"use client";
import { deleteProduct } from "@/app/actions/deleteProduct";
import { Product } from "@/app/utils/interfaces";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";


const ProductsTableClient = ({products}:{products: Product[]}) => {

    const handleDelete = async(productId:string) => {
    Swal.fire({
      title: "Are you sure?", text: "You won't be able to revert this!", icon: "warning",
      showCancelButton: true, confirmButtonColor: "#3085d6", cancelButtonColor: "#d33", 
      confirmButtonText: "Yes, delete it!", showLoaderOnConfirm:true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: async () => {
      try {
      const response = await deleteProduct(productId);
      return response;
      } catch (error) {
        console.log(error);
        return {
          acknowledged: false,
          message: "Failed to delete!",
        };
     }},
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        if (result.value.status) {
          Swal.fire("Success!", result.value.message, "success");
        } else {
          Swal.fire("Error!", result.value.message, "error");
        }
      }
    });
    };

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Image</TableHead>
            <TableHead className="w-300px">Name</TableHead>
            <TableHead>For</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product: Product) => (
            <TableRow key={product._id}>
              <TableCell>
                <Image
                  alt={product.productName}
                  src={product.image}
                  height={70}
                  width={50}
                   style={{width:"auto", height:"auto"}}
                />
              </TableCell>
              <TableCell className="font-medium">{product.productName}</TableCell>
              <TableCell>{product.targetAudience}</TableCell>
              <TableCell>
                { product.inStock > 0
                  ? `${product.inStock} stock` : <span className="text-red-600">Out of stock</span>}
              </TableCell>
              <TableCell>{product.price} TK</TableCell>
              <TableCell className="p-1">
               <Link href={`/dashboard/updateProduct/${product?._id}`}>
                 <button className="border-2 border-blue-500 text-blue-700 rounded p-1">
                   Update
                 </button>
               </Link>
              </TableCell>
              <TableCell onClick={() => handleDelete(product?._id as string)} className='p-1'>
                <button className='border-2 border-red-500 text-red-700 rounded py-1 px-2'>
                  Delete
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
};

export default ProductsTableClient;