"use client";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import AddressFormDialog from "./AddressFormDialog";
import { useState, useTransition } from "react";
import { deleteAddress } from "../actions/checkoutActions";
import { AddressType, Toast } from "../utils/interfaces";

type Props = {
  addresses: AddressType[];
  selectedAddress: string | null;
  setSelectedAddress: React.Dispatch<React.SetStateAction<string | null>>;
};

const DeliveryInfo = ({ addresses, selectedAddress, setSelectedAddress  }: Props) => {
  const [openAdd, setOpenAdd] = useState(false);
  const [editingAddr, setEditingAddr] = useState<AddressType | null>(null);

  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startTransitionDeleting] = useTransition();

  const handleSelectedAddress = (id: string) => {
    if (id) setSelectedAddress(id);
  };

  const handleDeleteAddress = (id: string) => {
    if (!id) return;
    setDeletingId(id);

    startTransitionDeleting(async () => {
      try {
        const res = await deleteAddress(id);
        if (res?.acknowledged) {
          if (selectedAddress === id) setSelectedAddress("");
          Toast.fire({ icon: "success", title: "Address deleted" });
        } else {
          Toast.fire({ icon: "error", title: res?.message });
        }
      } finally {
        setDeletingId(null);
      }
    });
  };

  return (
    <div className="bg-white px-2 md:px-6 py-1 rounded shadow-sm">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        <h2 className="text-lg font-medium text-gray-700 mb-2">
          Delivery Information
        </h2>

        {addresses?.length >= 3 ? (
          <span className="text-sm md:text-base text-red-400">
            You can add new address after delete an old address
          </span>
        ) : (
          <Dialog
            open={openAdd}
            onOpenChange={(val) => {
              if (!isPending) setOpenAdd(val);
            }}
          >
            <DialogTrigger asChild className="my-5">
              <Button variant="outline" className="my-0 md:my-2">
                Add new address
              </Button>
            </DialogTrigger>
            <AddressFormDialog
              dialogTitle="Add new shipping Address"
              actionFor="addNewAddr"
              startTransition={startTransition}
              isPending={isPending}
              setOpen={setOpenAdd}
            />
          </Dialog>
        )}
      </div>

      <div className="space-y-2 mb-8">
        {addresses?.map((addr) => (
          <div
            key={addr._id}
            className={`p-2 border rounded-lg transition ${
              selectedAddress === addr._id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <div className="flex justify-between items-center w-full gap-2">
              <label
                htmlFor={`address-${addr._id}`}
                className="flex items-center space-x-3 w-[76%] border-r-2 border-gray-300 cursor-pointer"
              >
                <input
                  id={`address-${addr._id}`}
                  type="radio"
                  name="address"
                  checked={selectedAddress === addr._id}
                  onChange={() => handleSelectedAddress(addr._id as string)}
                  className="w-5 h-5 cursor-pointer"
                />
                <div>
                  <p className="text-xs md:text-base md:font-semibold">
                    Phone: {addr.phone}
                  </p>
                  <p className="text-xs md:text-base text-gray-600">
                    House: {addr.house}
                  </p>
                </div>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAddr(addr)}
                  className="px-4 py-1 rounded shadow hover:shadow-lg transition text-sm"
                >
                  Edit
                </button>

                <button
                  type="button"
                  disabled={isDeleting && deletingId === addr._id}
                  onClick={() => handleDeleteAddress(addr._id as string)}
                  className="px-4 py-1 rounded shadow hover:shadow-lg transition text-sm text-red-600 disabled:opacity-50"
                >
                  {isDeleting && deletingId === addr._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog
        open={Boolean(editingAddr)}
        onOpenChange={(val) => {
          if (!isPending && !val) setEditingAddr(null);
        }}
      >
        {editingAddr && (
          <AddressFormDialog
            dialogTitle="Edit shipping Address"
            actionFor="editAddr"
            addr={editingAddr}
            startTransition={startTransition}
            isPending={isPending}
            setOpen={(val) => {
              if (!val) setEditingAddr(null);
            }}
          />
        )}
      </Dialog>
    </div>
  );
};

export default DeliveryInfo;