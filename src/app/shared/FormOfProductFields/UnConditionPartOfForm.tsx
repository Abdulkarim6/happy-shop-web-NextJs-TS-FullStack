import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Product } from '@/app/utils/interfaces';

interface ProductFormProps {
  initialData?: Product; 
}

const UnConditionPartOfForm = ({ initialData }: ProductFormProps) => {
  const isEditMode = Boolean(initialData);

    return (
        <>
          {initialData?._id && (
             <input type="hidden" name="productId" value={initialData._id} />
          )}
           <div className="space-y-2 mb-2">
              <Label htmlFor="name">Name</Label>
              <Input name="productName" defaultValue={initialData?.productName || ""} id="name" type="text" placeholder="Product Name" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="brand">Brand</Label>
              <Input name="brand" defaultValue={initialData?.brand || ""} id="brand" type="text" placeholder="Brand Name" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="price">Price</Label>
              <Input name="price" defaultValue={initialData?.price || ""} id="price" type="number" placeholder="Product Price" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="ageGroup">Age Group</Label>
              <Input name="ageGroup" defaultValue={initialData?.ageGroup || ""} id="ageGroup" type="text" placeholder="Age Group" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="inStock">Stock Quantity</Label>
              <Input name="inStock" defaultValue={initialData?.inStock || ""} id="inStock" type="number" placeholder="Product Quantity" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="image">
                {isEditMode ? "Change Image (Optional)" : "Product Image"}
              </Label>
              {
                isEditMode &&
               <input type="hidden" name="existingImage" value={initialData?.image} />
              }
              <Input name="image" id="image" type="file" className="border-slate-500" />
            </div>
        </>
    );
};

export default UnConditionPartOfForm;