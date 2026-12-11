import { AddressType, OrderedDataype, Toast } from '../utils/interfaces';

type Props = {
  myOrders: OrderedDataype[];
  selectedAddress: string | null;
};

const CheckOutCart = ({ myOrders, selectedAddress  }: Props) => {

    const subTotal = myOrders.reduce(
      (acc, item) => acc + Number(item.productPrice) * (item.productQuantity || 1), 0
    );
    
    const deliveryFee = 70 as number;
    const total = subTotal + deliveryFee;

    const handleProceed = () => {
      if (!selectedAddress) {
        Toast.fire({
          icon: "warning",
          title: "Please select an address",
        });
      } else {
      }
    };


    return (
        <div className="lg:w-1/3">
            <div className="bg-white p-4 rounded shadow-sm">
              <h3 className="text-gray-700 font-medium mb-3">Promotion</h3>
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Enter Store/Daraz Code"
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
                />
                <button className="btn-blue text-white px-6 py-2 rounded text-sm font-bold uppercase">
                  Apply
                </button>
              </div>

              {/* <div className="flex justify-between items-center mb-4">
                <h3 className="text-gray-700 font-medium"> Invoice and Contact Info </h3>
                <a href="#" className="text-blue-500 text-sm font-medium"> Edit </a>
              </div> */}

              <h3 className="text-gray-700 font-medium mb-4">Order Summary</h3>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Items Total ({myOrders.length | 0} Items)</span>
                <span>৳ {subTotal}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                <span>Delivery Fee</span>
                <span>৳ {deliveryFee}</span>
              </div>

              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-700">Total:</span>
                <span className="text-orange-custom text-lg font-bold"> ৳ {total} </span>
              </div>
              <div className="text-right text-xs text-gray-500 mb-6">
                VAT included, where applicable
              </div>

              <button
                onClick={handleProceed}
                disabled={!selectedAddress}
                className={`w-full py-3 rounded-lg font-bold transition ${
                  selectedAddress
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-500"
                }`}
              >
                Proceed to Pay
              </button>
            </div>
          </div>
    );
};

export default CheckOutCart;