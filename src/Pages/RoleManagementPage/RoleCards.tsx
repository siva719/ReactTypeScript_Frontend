
import React from 'react'
import { Role } from '../../Models/Role';
import useAuth from '../../auth/useAuth';

interface Props {
  roles: Role[];
}
const RoleCards = ({ roles }: Props) => {
  const { hasPermission } = useAuth();
  return (
    <div className="role-grid">
      {roles.map((role) => (
        <div key={role.id} className="role-card">
          <h3>{role.name}</h3>

          <p className="perm-label">Permissions:</p>
          <ul>
            {role.permissions.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div className="card-actions">
            {hasPermission("UPDATE_ROLE") && (
              <button className="update-btn">Update</button>
            )}

            {hasPermission("DELETE_ROLE") && (
              <button className="delete-btn">Delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default RoleCards
