import axios from "axios";

const BASE_URL = "http://localhost:4000";

export const getCategorias = async () => {
  const response = await axios.get(`${BASE_URL}/categorias`);
  return response.data;
};

export const createCategoria = async (categoria: any) => {
  const response = await axios.post(`${BASE_URL}/categorias`, categoria);
  return response.data;
};

export const updateCategoria = async (id: number, categoria: any) => {
  const response = await axios.put(`${BASE_URL}/categorias/${id}`, categoria);
  return response.data;
};

export const deletarCategoria = async (id: number) => {

  const response = await axios.delete(`${BASE_URL}/categorias/${id}`);
  return response.data;
};