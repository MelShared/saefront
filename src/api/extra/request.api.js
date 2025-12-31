import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const getRequestModel = async (idRequest) => {
  const url = `${API_URL}request/model/${idRequest}`;
  const data = { idRequest };
  return await sendRequest(url, "GET", data);
};

export const checkAccess = async (email, idRequestType) => {
  const url = `${API_URL}request/access`;
  const data = { email, idRequestType };
  return await sendRequest(url, "POST", data);
};

export const listRequest = async (email, idRequestType) => {
  const url = `${API_URL}request/list-request`;
  const data = { email, idRequestType };
  return await sendRequest(url, "POST", data);
};

export const getRequests = async () => {
  const url = `${API_URL}request/requests`;
  return await sendRequest(url, "GET");
};

export const getRequestById = async (id) => {
  const url = `${API_URL}request/info`;
  const data = { id };
  return await sendRequest(url, "POST", data);
};

export const changeStateRequest = async (ids, newState) => {
  const url = `${API_URL}request/change-state`;
  const data = { ids, newState };
  return await sendRequest(url, "POST", data);
}
