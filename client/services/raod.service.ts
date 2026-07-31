import api from "../lib/api";

class RAODService {
  async getAll() {
    const response = await api.get("/raod");
    return response.data;
  }

  async getById(id: number) {
    const response = await api.get(`/raod/${id}`);
    return response.data;
  }

  async create(data: any) {
    const response = await api.post("/raod", data);
    return response.data;
  }

  async update(id: number, data: any) {
    const response = await api.put(`/raod/${id}`, data);
    return response.data;
  }

  async delete(id: number) {
    const response = await api.delete(`/raod/${id}`);
    return response.data;
  }
}

export default new RAODService();