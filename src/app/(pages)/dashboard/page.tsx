export const dynamic="force-dynamic";
import Users from "../../dashboardComponents/Users/Users";
import { UsersContextProvider } from "@/app/contexts/usersPageContext/UsersContextProvider";
import SearchClient from "@/app/dashboardComponents/Users/SearchClient";
import { Suspense } from "react";
const UsersSkeleton = () => {
  return (
    <tbody className="w-full">
      {[...Array(5)].map((_, id) => (
        <tr key={id} className="animate-pulse">
          <td className="border p-2">
            <div className="h-5 bg-slate-200 rounded w-3/4 mx-auto" />
          </td>
          <td className="border p-2">
            <div className="h-5 bg-slate-200 rounded w-4/5 mx-auto" />
          </td>
          <td className="border p-2">
            <div className="h-7 bg-slate-200 rounded w-3/5 mx-auto" />
          </td>
          <td className="border p-2">
            <div className="h-7 bg-slate-200 rounded w-3/5 mx-auto" />
          </td>
        </tr>
      ))}
    </tbody>
  );
};

const page = () => {
    return (
        <UsersContextProvider>
          <div className="space-y-4">
            <SearchClient />
  
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Email</th>
                  <th className="border p-2">Update</th>
                  <th className="border p-2">Delete</th>
                </tr>
              </thead>
  
            <Suspense fallback={<UsersSkeleton/>}>
              <Users />
            </Suspense>
            </table>
          </div>
        </UsersContextProvider>
    );
};

export default page;