import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const checkAdvance = async (data) => {
    const url = `${API_URL}advance/check-advance`;
    return await sendRequest(url, "POST", data);
};