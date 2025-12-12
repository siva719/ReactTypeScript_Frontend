import axiosInstance from "../api/axiosInstance"
import { User } from "../Models/User"

const UserService ={
   getAllUsers: async () => {
        const res  = await axiosInstance.get<User []>("/user")
        return res;
    },
    async getUserById(id: number){
        const res = await axiosInstance.get<User>("/user/id")
        return res;
    }

    //  async get
} 
