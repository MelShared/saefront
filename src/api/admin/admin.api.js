import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const getCountRequestsMonth = async (typeRequest, statusRequest) => {
  const url = `${API_URL}admin/requests`;
  const data = { typeRequest, statusRequest };
  return await sendRequest(url, "POST", data);
};

export const getCountRequestsDay = async () => {
  const url = `${API_URL}admin/requests-day`;
  return await sendRequest(url, "GET");
};

export const getCountRequestsWeek = async (typeRequest, statusRequest) => {
  const url = `${API_URL}admin/requests-week`;
  const data = { typeRequest, statusRequest };
  return await sendRequest(url, "POST", data);
};

export const getUsers = async () => {
  const url = `${API_URL}admin/users`;
  return await sendRequest(url, "GET");
};

export const getUserById = async (id) => {
  const url = `${API_URL}admin/user`;
  const data = { id };
  return await sendRequest(url, "POST", data);
};

export const putUserById = async (
  idUser,
  name,
  middlename,
  lastname,
  surname,
  ci,
  email,
  ipname,
  telf,
  phone
) => {
  const url = `${API_URL}admin/update`;
  const data = {
    idUser,
    name,
    middlename,
    lastname,
    surname,
    ci,
    email,
    ipname,
    telf,
    phone,
  };
  return await sendRequest(url, "PUT", data);
};

export const putRequest = async (
  status,
  finaleDate,
  observation,
  requestId
) => {
  const url = `${API_URL}admin/update-request`;
  const data = { status, finaleDate, observation, requestId };
  return await sendRequest(url, "PUT", data);
};
