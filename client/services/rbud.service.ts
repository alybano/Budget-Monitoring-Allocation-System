import api from "../lib/api";

class RBUDService {
  async getAll() {
    const response = await api.get("/rbud");
    return response.data;
  }

  async getById(id: number) {
    const response = await api.get(`/rbud/${id}`);
    return response.data;
  }

  async create(data: any) {
    const response = await api.post("/rbud", data);
    return response.data;
  }

  async update(id: number, data: any) {
    const response = await api.put(`/rbud/${id}`, data);
    return response.data;
  }

  async delete(id: number) {
    const response = await api.delete(`/rbud/${id}`);
    return response.data;
  }
}

export default new RBUDService();