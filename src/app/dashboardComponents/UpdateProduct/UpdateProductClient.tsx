// "use client"
// import { updateProduct } from "@/app/actions/updateProduct";
// import ConditionPartOfForm from "@/app/shared/FormOfProductFields/ConditionPartOfForm";
// import UnConditionPartOfForm from "@/app/shared/FormOfProductFields/UnConditionPartOfForm";
// import { CategoriesForAllType, Product, Toast } from "@/app/utils/interfaces";
// import { Spinner } from "@/components/ui/spinner";
// import Form from "next/form";
// import { useRouter } from "next/navigation";
// import { useActionState, useEffect } from "react";

// type ParamsType = {
//   categoriesForAll: CategoriesForAllType[];
//   product: Product;
// };
// const UpdateProductClient = ({categoriesForAll, product}:ParamsType) => {
//     const initialState = { productid: product._id as string,  message: "", acknowledged: false};
//     const [state, formAction, ispending] = useActionState(updateProduct, initialState);
//     const router = useRouter();

//     useEffect(() => {
//       if(state?.acknowledged){
//         Toast.fire({
//           icon:"success",
//           title:state?.message
//         });
//         router.refresh();
//       }
//       if(state?.acknowledged){
//         Toast.fire({
//           icon:"error",
//           title:state?.message
//         });
//          router.refresh();
//       }
      
//     }, [state, router])

//     return (
//     <Form action={formAction} className='w-full my-1'>
//       <div className="grid grid-cols-1 md:grid-cols-2 space-x-5" >
//       <UnConditionPartOfForm/>
//       <ConditionPartOfForm state={state} categoriesForAll={categoriesForAll}/>
//       </div>
      
//         <button type='submit' className='block hover:bg-sky-600 bg-sky-500 mx-auto p-2 rounded w-[300px] text-lg font-medium mt-5'>
//           {
//            ispending ? 
//             <span className='flex justify-center items-center'><Spinner className='size-4'/> processing...</span>
//            :
//            "Update"
//           }
//         </button>
//     </Form>  
//     );
// };

// export default UpdateProductClient;