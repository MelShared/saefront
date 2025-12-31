import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const uploadFile = async (file) => {
  const url = `${API_URL}file/upload`;

  // Crear un FormData para enviar el archivo
  const formData = new FormData();
  formData.append("file", file);

  // Usar sendRequest para hacer la solicitud POST
  return await sendRequest(url, "POST", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getFilesByRequestId = async (idRequest) => {
  const url = `${API_URL}file/${idRequest}`;
  return await sendRequest(url, "GET");
};
