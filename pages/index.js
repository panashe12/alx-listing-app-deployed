import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getProperties = async () => {
  const response = await axios.get(`${API_BASE_URL}/properties`);
  return response.data;
};
