import axios from "axios"
import apiPath from "./apiPath"
import Cookies from "js-cookie"

export const getCustomerApi = async () => {
  try {
    const response = await axios.get(apiPath.getCustomer);
    console.log(response);
    return response;
  } catch (error) {
    return error;
  }
}

export const addCustomerOneApi = async (id) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(apiPath.addCustomer + id, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    return response;
  } catch (error) {
    return error;
  }
}

export const addCustomerApi = async (formData) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(apiPath.addCustomer, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    return response;
  } catch (error) {
    return error;
  }
}

export const updateCustomerApi = async (id, formData) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.put(apiPath.updateCustomer + id, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    return response;
  } catch (error) {
    return error;
  }
}

export const deleteCustomerApi = async (id) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.delete(apiPath.deleteCustomer + id, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    return response;
  } catch (error) {
    return error;
  }
}