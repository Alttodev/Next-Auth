import { clientAxios, createServerAxios } from "../../lib/axios";


export const ListData = async () => {
  const response = await clientAxios.get('/recipes/1');
  return response?.data;
};

export const ListProducts = async () => {
  const response = await clientAxios.get('/products');
  return response?.data;
};

