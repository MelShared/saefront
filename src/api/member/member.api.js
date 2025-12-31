import { sendRequest } from "@/utils/utils.js";
import { API_URL } from "../config.api.js";

export const getUserBank = async (memberCode) => {
  const url = `${API_URL}user/bank`;
  const data = { memberCode };
  return await sendRequest(url, "POST", data);
};

export const getUser = async () => {
  const url = `${API_URL}user/info`;
  return await sendRequest(url, "POST");
};

export const getUserByEmail = async (email) => {
  const url = `${API_URL}user/list`;
  const data = { email }
  return await sendRequest(url, "POST", data);
};

export const getUserRequests = async () => {
  const url = `${API_URL}user/requests`;
  return await sendRequest(url, "POST");
};

export const getAmount = async (memberCode) => {
  const url = `${API_URL}user/amount`;
  const data = { memberCode };
  return await sendRequest(url, "POST", data);
};

export const postRequest = async (
  idUser,
  idRequestType,
  idRequestStatus,
  numRequest,
  dateStartRequest,
  dateEndRequest,
  billRequest,
  observationRequest
) => {
  const url = `${API_URL}user/request`;
  const data = {
    idUser,
    idRequestType,
    idRequestStatus,
    numRequest,
    dateStartRequest,
    dateEndRequest,
    billRequest,
    observationRequest,
  };
  return await sendRequest(url, "POST", data);
};

export const putUser = async (
  memberCode,
  idBank,
  idTypeAccount,
  numAccount,
  email,
  phone,
  telf,
  docUser,
  docBank,
  docRuc
) => {
  const url = `${API_URL}user/update`;
  const data = {
    memberCode,
    idBank,
    idTypeAccount,
    numAccount,
    email,
    phone,
    telf,
    docUser,
    docBank,
    docRuc,
  };
  return await sendRequest(url, "PUT", data);
};
