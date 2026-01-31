import { Helmet } from "react-helmet-async";
import UserOfTable from "./UserOfTable";

const UserManage = () => {
  return (
    <div>
      <Helmet>
        <title> Users | English Hive </title>
      </Helmet>
      <UserOfTable></UserOfTable>
    </div>
  );
};

export default UserManage;
