
import axios from "axios";

const API_URL = "http://localhost:3001/products";

// Get all products
export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Add a new product
export const addProduct = async (product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
};

// Update a product
export const updateProduct = async (id, product) => {
  const response = await axios.put(`${API_URL}/${id}`, product);
  return response.data;
};

// Delete a product
export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
