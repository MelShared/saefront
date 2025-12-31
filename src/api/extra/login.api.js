import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const auth = async (ci, password) => {
  const url = `${API_URL}login/auth`;
  const data = { ci, password };
  return await sendRequest(url, "POST", data);
};
