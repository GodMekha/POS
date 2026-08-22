import axios from "axios"
import apiPath from "./apiPath"
import Cookies from "js-cookie"

export const getProductApi = async () => {
  try {
    const token = Cookies.get("token");
    const response = await axios.get(apiPath.getProduct, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
      }
    });
    console.log(response);
    return response;
  } catch (error) {
    return error;
  }
}

export const getProductOneApi = async (id) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(apiPath.getProductOne + id, {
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

export const getProductByCategoryApi = async (id) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(apiPath.getProductByCategory + id, {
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

export const addProductApi = async (formData) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(apiPath.addProduct, formData, {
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

export const updateProductApi = async (id, formData) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.put(apiPath.updateProduct + id, formData, {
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

export const deleteProductApi = async (id) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.delete(apiPath.deleteProduct + id, {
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