export interface Task{
    id: number,
    name: string,
     description: string;
   assignedTo?: string;        
  createdBy?: string;  
  userId: string,
  username:string
    
}


export interface TaskRequestDto {
  title: string;
  description: string;
  userId: number;
}



// export interface UpdateTaskPayload {
//   title?: string;
//   description?: string;
//   assignedTo?: string;
// }
// export interface PaginatedResponse<T> {
//   content: T[];
//   totalPages: number;
//   totalElements: number;
//   size: number;
//   number: number;
// }