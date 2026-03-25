import axiosClient from "../api-client";

export const commonService = {
  getList(url: string, request: any) {
    return axiosClient.get(url, { params: request });
  },
  getById(url: string, id: string) {
    return axiosClient.get(`${url}/${id}`);
  },
  create(url: string, request: any) {
    return axiosClient.post(`${url}`, request);
  },
  update(url: string, id: string, request: any) {
    return axiosClient.put(`${url}/${id}`, request);
  },
  delete(url: string, id: string) {
    return axiosClient.delete(`${url}/${id}`);
  },
  post(url: string, data?: any) {
    return axiosClient.post(url, data);
  },
};
