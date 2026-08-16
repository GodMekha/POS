import axios from "axios"
import apiPath from "./apiPath"
import Cookies from "js-cookie"

export const getCustomerApi = async () => {
  try {
    const response = await axios.get(apiPath.)
  } catch (error) {
    return error
  }
}