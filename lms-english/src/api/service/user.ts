import axiosClient from '../api-client';
import { commonService } from './common';

export const userService = {
  getList(url: string, request: any) {
    return axiosClient.get(url, { params: request });
  },
  getById(url: string, id: string) {
    return axiosClient.get(`${url}/${id}`);
  },
  delete(url: string, id: string) {
    return axiosClient.delete(`${url}/${id}`);
  },
  create(url: string, data: FormData) {
    return axiosClient.post(url, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  update(url: string, id: string, data: FormData) {
    return axiosClient.put(`${url}/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
