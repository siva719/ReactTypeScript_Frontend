import React, { useContext, useEffect, useState } from 'react'
import { Role } from '../../Models/Role';
import RoleService from '../../Services/RoleService';
import useAuth from '../../auth/useAuth';
import NoAccess from '../../Utils/NoAccess';
import RoleCards from './RoleCards';
import Pagination from '../../Utils/Pagination';

const RoleManagement = () => {
 const [roles, setRoles] = useState<Role[]>([]);
 const[page,setPage] =useState(0)
 const { hasPermission } = useAuth();
 const[totalPage,setTotalPage] = useState();
 const size =9;

 const loadRoles = async () => {
    const data = await RoleService.getAllRoles();
    setRoles(data);
  };


 useEffect(() => {
    loadRoles();
  }, []);

  return (
      <div className="role-page">
        <div className="header">
            <h2>Role Management</h2>
            {hasPermission("CREATE_ROLE") && (
          <button className="create-btn">
            Create Role
          </button>
        )}
        </div>

        {/* { hasPermission("READ_ROLE")?
            // <RoleCards roles={roles} />
            // <Pagination />
            :
            <NoAccess message="You do not have permission to view roles." />

        } */}
      </div>
  )
}

export default RoleManagement

