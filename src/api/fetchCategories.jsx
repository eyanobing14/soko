import axios from "axios";
import { API_BASE_URL, API_URLS } from "../api/constant";
export const fetchCategories = async () => {
  const url = API_BASE_URL + API_URLS.GET_CATEGORIES;
  try {
    const result = await axios(url, {
      method: "GET",
      withCredentials: true, // add this line
    });
    return result?.data;
  } catch (err) {
    if (err.response) {
      // Server responded with a status outside 2xx
      console.log("Server error:", err.response.status, err.response.data);
    } else if (err.request) {
      // Request was made but no response received
      console.log(
        `No response received from ${url}. Possible causes: CORS, server not running, network error.`
      );
      console.log("Request details:", err.request);
    } else {
      // Something else happened
      console.log("Error", err.message);
    }
    throw err; // rethrow for upstream handling
  }
};
