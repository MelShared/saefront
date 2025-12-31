import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const getBanks = async () => {
  const url = `${API_URL}bank/info`;
  return await sendRequest(url, "GET");
};
