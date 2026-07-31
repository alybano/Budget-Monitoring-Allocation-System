export interface User {
  id: number;
  fullname: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserRequest {
  fullname: string;
  email: string;
  password: string;
  role: string;
}

export interface UpdateUserRequest {
  fullname: string;
  email: string;
  role: string;
  status: string;
}