import axios from "axios";

export async function sendRequest(url, method = "GET", data = {}, config = {}) {
  try {
    const requestOptions = {
      url,
      method,
      withCredentials: true,
      ...config,
    };

    // Solo agrega `data` si el método no es GET
    if (method !== "GET") {
      requestOptions.data = data;
    }

    const response = await axios(requestOptions);
    return response.data;
  } catch (error) {
    console.error(`Error in sendRequest: ${error}`);
    throw error;
  }
}
