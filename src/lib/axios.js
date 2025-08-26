import { authOptions } from '../app/api/auth/[...nextauth]/route';
import axios from 'axios';
import { getServerSession } from 'next-auth';

const baseURL = 'https://dummyjson.com';


export const createServerAxios = async () => {
  const session = await getServerSession(authOptions);
  const token = session?.user?.authorization?.access_token;

  return axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
};

export const clientAxios = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});
