import axios from "axios";
import apiPath from "./apiPath";
import { setTokenToCookie } from "../util/cookie";

export const LoginApi = async ({ phoneNumber, password }) => {
  try {
    // 💡 Use URLSearchParams to force true x-www-form-urlencoded formatting
    const payload = new URLSearchParams();
    payload.append("phoneNumber", phoneNumber);
    payload.append("password", password);

    // Send the serialized payload directly to your backend
    const response = await axios.post(apiPath.loginPath, payload, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    // Handle token mapping safely
    if (response.data && response.data.token) {
      const token = response.data.token;
      setTokenToCookie(token);
    }

    console.log("Login API Response:", response);
    return response; 
    
  } catch (error) {
    console.error("Login API Error:", error);
    // 💡 Crucial: Throw the error so your useLogin hook can catch it!
    throw error;
  }
};
