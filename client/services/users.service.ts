import api from "../lib/api";

class UsersService {
  async getAll() {
    const response = await api.get("/users");
    return response.data;
  }

  async getById(id: number) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  }

  async create(data: any) {
    const response = await api.post("/users", data);
    return response.data;
  }

  async update(id: number, data: any) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  }

  async delete(id: number) {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }
}

export default new UsersService();