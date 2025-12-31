import { sendRequest } from "@/utils/request.utils.js";
import { API_URL } from "../config.api.js";

export const sendEmailNotification = async (payload) => {
    const url = `${API_URL}email/send-email`;
    return await sendRequest(url, "POST", payload);
}