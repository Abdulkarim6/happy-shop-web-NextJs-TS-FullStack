import { UserType } from '@/app/utils/interfaces';
import UsersTable from './UsersTable';
import dbConnect from '@/lib/dbConnect';

const Users = async() => {
   const collection = dbConnect("users");
   const res = await collection.find().project({password:0}).toArray();
   const users = res?.map((r) => ({ ...r, _id: r._id.toString() }));
   
    return (
      <UsersTable users={users as UserType[]}/>
    );
};

export default Users;