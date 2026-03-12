import { ENDPOINTS } from '@/api/endpoint';
import axiosClient from '@/api/api-client';

export const permissionService = {
  url: ENDPOINTS.API_PERMISSION,

  initPermissions(): Promise<any> {
    return axiosClient.post(`${this.url}/init`);
  },

  getAllPermissions(): Promise<any> {
    return axiosClient.get(`${this.url}/get-all-permissions`);
  },

  getRolePermission(roleId: string): Promise<any> {
    return axiosClient.get(`${this.url}/get-role-permission/${roleId}`);
  },

  getClassRolePermission(classRoleId: string): Promise<any> {
    return axiosClient.get(`${this.url}/get-class-role-permission/${classRoleId}`);
  },

  getMenuPermission(menuId: string): Promise<any> {
    return axiosClient.get(`${this.url}/get-menu-permission/${menuId}`);
  },

  getPlanPermission(planId: string): Promise<any> {
    return axiosClient.get(`${this.url}/get-plan-permission/${planId}`);
  },

  setRolePermission(roleId: string, permissionIds: string[]): Promise<any> {
    return axiosClient.post(`${this.url}/set-role-permission/${roleId}`, permissionIds);
  },

  setClassRolePermission(classRoleId: string, permissionIds: string[]): Promise<any> {
    return axiosClient.post(`${this.url}/set-class-role-permission/${classRoleId}`, permissionIds);
  },

  setMenuPermission(menuId: string, permissionIds: string[]): Promise<any> {
    return axiosClient.post(`${this.url}/set-menu-permission/${menuId}`, permissionIds);
  },

  setPlanPermission(planId: string, permissionIds: string[]): Promise<any> {
    return axiosClient.post(`${this.url}/set-plan-permission/${planId}`, permissionIds);
  },
};
