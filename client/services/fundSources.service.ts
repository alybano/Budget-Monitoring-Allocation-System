import api from "../lib/api";

class FundSourcesService {
  async getAll() {
    const response = await api.get("/fund-sources");
    return response.data;
  }

  async getById(id: number) {
    const response = await api.get(`/fund-sources/${id}`);
    return response.data;
  }

  async create(data: any) {
    const response = await api.post("/fund-sources", data);
    return response.data;
  }

  async update(id: number, data: any) {
    const response = await api.put(`/fund-sources/${id}`, data);
    return response.data;
  }

  async delete(id: number) {
    const response = await api.delete(`/fund-sources/${id}`);
    return response.data;
  }
}

export default new FundSourcesService();