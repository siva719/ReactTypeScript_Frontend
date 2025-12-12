import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { Role } from '../Models/Role';

const RoleService = {
  getAllRoles: async (): Promise<Role[]> => {
    const res = await axiosInstance.get("/roles");
    return res.data;
  },

  getRoleById: async (id: number): Promise<Role> => {
    const res = await axiosInstance.get(`/roles/${id}`);
    return res.data;
  },

  createRole: async (data: Role) => {
    const res = await axiosInstance.post("/roles", data);
    return res.data;
  },

  updateRole: async (id: number, data: Role) => {
    const res = await axiosInstance.put(`/roles/${id}`, data);
    return res.data;
  },

  deleteRole: async (id: number) => {
    const res = await axiosInstance.delete(`/roles/${id}`);
    return res.data;
  }
};

export default RoleService;
