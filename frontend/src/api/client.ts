import axios from "axios";

const API_URL = "https://elma-company-catalog-site.onrender.com";

export const apiClient = axios.create({ baseURL: API_URL });

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  inStock: boolean;
  categoryId: number;
  category: Category;
  attributes?: Record<string, string>;
}

export const categoriesApi = {
  getAll: () =>
    apiClient.get<{ data: Category[] }>("/category").then((r) => r.data.data),
  create: (dto: { name: string; description?: string }) =>
    apiClient
      .post<{ data: Category }>("/category", dto)
      .then((r) => r.data.data),
  update: (id: number, dto: Partial<{ name: string; description?: string }>) =>
    apiClient
      .patch<{ data: Category }>(`/category/${id}`, dto)
      .then((r) => r.data.data),
  remove: (id: number) => apiClient.delete(`/category/${id}`),
};

export const productsApi = {
  getAll: () =>
    apiClient.get<{ data: Product[] }>("/product").then((r) => r.data.data),
  getOne: (id: number) =>
    apiClient.get<{ data: Product }>(`/product/${id}`).then((r) => r.data.data),
  create: (formData: FormData) =>
    apiClient
      .post<{ data: Product }>("/product", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data.data),
  update: (id: number, formData: FormData) =>
    apiClient
      .patch<{ data: Product }>(`/product/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data.data),
  remove: (id: number) => apiClient.delete(`/product/${id}`),
};

export const authApi = {
  login: (email: string, password: string) =>
    apiClient
      .post<{ token: string; user: { id: number; email: string } }>(
        "/auth/login",
        {
          email,
          password,
        }
      )
      .then((r) => r.data),
};
