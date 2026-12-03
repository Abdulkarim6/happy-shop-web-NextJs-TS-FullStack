import { useState } from "react";
import { editAddressAction, saveAddressAction } from "../actions/checkoutActions";
import {DialogContent, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog";
import { AddressType, Toast } from "../utils/interfaces";

type paramsType = {
  actionFor:"addNewAddr" | "editAddr";
  isPending:boolean;
  addr?: AddressType;
  dialogTitle: string
  startTransition:(Callback: () => void) => void;
  setOpen:React.Dispatch<React.SetStateAction<boolean>>;
}

const AddressFormDialog = ({actionFor, isPending,startTransition,setOpen, addr, dialogTitle}:paramsType) => {
  console.log(dialogTitle);
  
    const [region, setRegion] = useState(addr?.region || "");
    const [city, setCity] = useState(addr?.city || "");
    const [area, setArea] = useState(addr?.area || "");

    const handleSaveAddress = async (formData: FormData) => {
      if(actionFor === "addNewAddr"){
        startTransition(async () => {
          const result = await saveAddressAction(formData);
    
          if (result?.success) {
            console.log(result?.message); 
            setOpen(false);
          } else {
            console.error(result?.message);
            Toast.fire({ icon: "error", title: 'Something went wrong!' });
          }
        });
      }
      if(actionFor === "editAddr"){
        startTransition(async () => {
          const result = await editAddressAction(formData);
    
          if (result?.success) {
            console.log(result?.message); 
            setOpen(false);
          } else {
            console.error(result?.message);
            Toast.fire({ icon: "error", title: 'Something went wrong!' });
          }
        });
      }
      
    };

    return (
        <DialogContent className="w-full bg-slate-100 sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {dialogTitle}
              </DialogTitle>
            </DialogHeader>
          <form action={handleSaveAddress}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              {/* Full Name - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1"> Full name </label>
                <input
                  name="name"
                  type="text"
                  required 
                  placeholder="Enter your first and last name"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>

              {/* Region - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1"> Region </label>
                <select
                  name="region"
                  required 
                  value={region || ""}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 focus:outline-none focus:border-blue-400 bg-white"
                >
                  {/* ডিফল্ট ভ্যালু ফাঁকা রাখতে হবে যাতে required কাজ করে */}
                  <option value="" disabled>Please choose your region</option>
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chittagong">Chittagong</option>
                </select>
              </div>

              {/* Phone Number - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1"> Phone Number </label>
                <input
                  name="phone"
                  type="text"
                  required
                  defaultValue={addr?.phone || ""}
                  placeholder="Please enter your phone number"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>

              {/* City - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">City</label>
                <select
                  name="city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 focus:outline-none focus:border-blue-400 bg-white"
                >
                  <option value="" disabled>Please choose your city</option>
                  <option value="Dhaka City">Dhaka City</option>
                  <option value="Chittagong City">Chittagong City</option>
                </select>
              </div>

              {/* Area - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">Area</label>
                <select
                  name="area"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 focus:outline-none focus:border-blue-400 bg-white"
                >
                  <option value="" disabled>Please choose your area</option>
                  <option value="Gulshan">Gulshan</option>
                  <option value="Banani">Banani</option>
                </select>
              </div>


              {/* Address - Required */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Address
                </label>
                <input
                  name="address"
                  type="text"
                  required
                  defaultValue={addr?.house}
                  placeholder="House# 123, Street# 123, ABC Road"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <div className="mt-6">
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isPending}
                  className={`flex items-center gap-2 px-6 py-3 border-2 rounded text-xs font-bold uppercase 
                  ${
                    isPending
                      ? "bg-gray-300 border-gray-300 text-gray-500 cursor-not-allowed"
                      : "border-blue-400 text-blue-500 bg-blue-50 hover:bg-blue-100"
                  }`}
                >
                  {isPending ? "SAVING..." : "SAVE"}
                </button>
              </div>
            </div>
          </form>
        </DialogContent>
    );
};

export default AddressFormDialog;