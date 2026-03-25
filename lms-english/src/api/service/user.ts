import axiosClient from '../api-client';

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
  /** Admin: khóa (locked: true) / mở khóa (locked: false) */
  setLockStatus(url: string, id: string, locked: boolean) {
    return axiosClient.put(`${url}/${id}/lock-status`, { locked });
  },
};
