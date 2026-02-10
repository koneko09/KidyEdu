import { message } from "antd";
import axiosClient from "@/api/api-client";
import type { AxiosError } from "axios";

class ApiService {
  async get<T>(endpoint: string): Promise<T> {
    try {
      const res = await axiosClient.get<T>(endpoint);
      return res.data;
    } catch (error: unknown) {
      // keep user-friendly messages
      const err = error as AxiosError;
      message.error(err?.message || "Lỗi khi tải dữ liệu");
      throw error;
    }
  }

  async post<T>(endpoint: string, data: Record<string, unknown>): Promise<T> {
    try {
      const res = await axiosClient.post<T>(endpoint, data);
      return res.data;
    } catch (error: unknown) {
      const err = error as AxiosError;
      message.error(err?.message || "Lỗi khi gửi dữ liệu");
      throw error;
    }
  }

  async put<T>(endpoint: string, data: Record<string, unknown>): Promise<T> {
    try {
      const res = await axiosClient.put<T>(endpoint, data);
      return res.data;
    } catch (error: unknown) {
      const err = error as AxiosError;
      message.error(err?.message || "Lỗi khi cập nhật dữ liệu");
      throw error;
    }
  }

  async delete<T>(endpoint: string): Promise<T> {
    try {
      const res = await axiosClient.delete<T>(endpoint);
      return res.data;
    } catch (error: unknown) {
      const err = error as AxiosError;
      message.error(err?.message || "Lỗi khi xóa dữ liệu");
      throw error;
    }
  }
}

export const apiService = new ApiService();
