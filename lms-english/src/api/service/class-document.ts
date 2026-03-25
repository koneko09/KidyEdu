import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';

export type ClassDocumentAttachmentKind = 'image' | 'video' | 'word' | 'unknown';

export interface ClassDocumentDto {
  id: string;
  classId: string;
  title?: string;
  description?: string;
  fileUrl?: string;
  fileName?: string;
  fileContentType?: string;
}

export interface ClassDocumentSavePayload {
  classId: string;
  title?: string;
  description?: string;
  // files are appended as FormData: imageFile/videoFile/wordFile
  // removeFile is appended to clear existing attachment on update
  removeFile?: boolean;
}

export const classDocumentService = {
  listByClassId(classId: string) {
    return axiosClient.get(`${ENDPOINTS.API_CLASS_DOCUMENT}/list/${classId}`);
  },

  create(data: FormData) {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_DOCUMENT}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  update(id: string, data: FormData) {
    return axiosClient.put(`${ENDPOINTS.API_CLASS_DOCUMENT}/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  delete(id: string) {
    return axiosClient.delete(`${ENDPOINTS.API_CLASS_DOCUMENT}/${id}`);
  },
};

