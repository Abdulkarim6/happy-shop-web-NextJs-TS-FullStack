import { UserType } from '@/app/utils/interfaces';
import UsersTable from './UsersTable';
import { getUsers } from '@/lib/data/users';

const Users = async() => {
  const { data } =  await getUsers();
   
  return (
    <UsersTable users={data as UserType[]}/>
  );
};

export default Users;