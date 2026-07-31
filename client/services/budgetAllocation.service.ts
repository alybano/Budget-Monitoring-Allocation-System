import api from "../lib/api";

class BudgetAllocationService {
  async getAll() {
    const response = await api.get("/budget-allocation");
    return response.data;
  }

  async getById(id: number) {
    const response = await api.get(`/budget-allocation/${id}`);
    return response.data;
  }

  async create(data: any) {
    const response = await api.post("/budget-allocation", data);
    return response.data;
  }

  async update(id: number, data: any) {
    const response = await api.put(`/budget-allocation/${id}`, data);
    return response.data;
  }

  async delete(id: number) {
    const response = await api.delete(`/budget-allocation/${id}`);
    return response.data;
  }
}

export default new BudgetAllocationService();