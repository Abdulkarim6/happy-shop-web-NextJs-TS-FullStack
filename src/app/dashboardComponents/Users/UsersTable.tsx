'use client';
import { deleteUser } from "@/app/actions/deleteUser";
import { makeAdmin } from "@/app/actions/makeAdmin";
import { useUsersContext } from "@/app/contexts/usersPageContext/UsersContextProvider";
import { UserType } from "@/app/utils/interfaces";
import Swal from "sweetalert2";

export default function UsersTable({ users }: { users: UserType[] }) {
  const { query } = useUsersContext();
  const searchTerm = (query || "").trim().toLowerCase();
  
  const filteredUsers = users?.filter((u:UserType) =>{
    if (!searchTerm) return true;

    const name = u.name?.toLowerCase().includes(query.toLowerCase());
    const email = u.email?.toLowerCase().includes(query.toLowerCase());

    return name || email;
  });
  
    const handleDelete = async(userId:string) => {
      const result = await Swal.fire({
        title: "Are you sure?", text: "You won't be able to revert this!", icon: "warning",
        showCancelButton: true, confirmButtonColor: "#3085d6", cancelButtonColor: "#d33", 
        confirmButtonText: "Yes, delete it!", showLoaderOnConfirm:true,
        allowOutsideClick: () => !Swal.isLoading(),
        preConfirm: async () => {
        try {
          const response = await deleteUser(userId);
          return response;
        } catch (error) {
          Swal.showValidationMessage("Request failed. Please try again.");
        }},
      });
  
      if (result.isConfirmed && result.value) {
        if (result.value.status) {
          Swal.fire("Success!", result.value.message, "success");
        } else {
          Swal.fire("Error!", result.value.message, "error");
        }
      }
    };

    const handleMakeAdmin = async (userId: string) => {
    const result = await Swal.fire({
      title: "Are you sure?", text: "You want to make him/her an admin!", icon: "warning",
      showCancelButton: true, confirmButtonColor: "#3085d6", cancelButtonColor: "#d33",
      confirmButtonText: "Yes!", cancelButtonText: "No!", showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(), 
      preConfirm: async () => {
        try {
          const response = await makeAdmin(userId);
          return response;
        } catch (error) {
          Swal.showValidationMessage("Request failed. Please try again.");
        }
      },
    });
  
    if (result.isConfirmed && result.value) {
      if (result.value.status) {
        Swal.fire("Success!", result.value.message, "success");
      } else {
        Swal.fire("Error!", result.value.message, "error");
      }
    }
  };

  return (
    <tbody>
      {filteredUsers?.map((user, i) => (
        <tr className="border-b" key={i}>
          <td className="p-2">{user.name}</td>
          <td className="p-2">{user.email}</td>
          <td>
            <button 
            disabled={user?.role === "admin"}
            onClick={() => handleMakeAdmin(user?._id)}
            className={`${user?.role === "admin" ? "bg-green-500" : "bg-blue-500"} text-white px-3 py-1 rounded`}>
             {user?.role === "admin" ? "Admin" : "Make Admin"}
            </button>
          </td>
          <td onClick={() => handleDelete(user?._id)} className="p-2">
            <button className="bg-red-500 text-white px-3 py-1 rounded">
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  );
};
