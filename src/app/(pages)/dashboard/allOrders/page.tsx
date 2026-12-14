export const dynamic = "force-dynamic";
import OrdersManageTable from "@/app/dashboardComponents/OrdersManageTable/OrdersManageTable";
import { getAllOrders } from "@/lib/data/allOrders";

const page = async() => {
    const allOrders = await getAllOrders();
    return (
      <div>
        <OrdersManageTable allOrders={allOrders}/>
      </div>
    );
};

export default page;