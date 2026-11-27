import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const UnConditionPartOfForm = () => {
    return (
        <>
           <div className="space-y-2 mb-2">
              <Label htmlFor="name">Name</Label>
              <Input name="productName" id="name" type="text" placeholder="Product Name" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="brand">Brand</Label>
              <Input name="brand" id="brand" type="text" placeholder="Brand Name" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="price">Price</Label>
              <Input name="price" id="price" type="number" placeholder="Product Price" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="ageGroup">Age Group</Label>
              <Input name="ageGroup" id="ageGroup" type="text" placeholder="Age Group" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="inStock">Stock Quantity</Label>
              <Input name="inStock" id="inStock" type="number" placeholder="Product Quantity" className='border-slate-500' />
            </div>
            <div className="space-y-2 mb-2">
              <Label htmlFor="image">Image</Label>
              <Input name="image" id="image" type="file" placeholder="Image" className='border-slate-500' />
            </div>   
        </>
    );
};

export default UnConditionPartOfForm;