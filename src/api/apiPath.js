const baseUrl = "http://localhost:8000/api";

export default class apiPath {
  // ----- login -----
  static loginPath = `${baseUrl}/user/login/Admin`;

  // ---- category ----
  static addCategory = `${baseUrl}/category/create`;
  static getCategory = `${baseUrl}/category/selAll`;
  static getCategoryOne = `${baseUrl}/category/selOne/`;
  static updateCategory = `${baseUrl}/category/update/`;
  static deleteCategory = `${baseUrl}/category/delete/`;

  // ---- product ----
  sCustomer = `${baseUrl}/product/selAll`;
  static addProduct = `${baseUrl}/product/create`;
  static updateProduct = `${baseUrl}/product/update/`;
  static deleteProduct = `${baseUrl}/product/delete/`;
  static getProductByCategory = `${baseUrl}/product/selBy/`;

  // ---- customer ----
  static getCustomer = `${baseUrl}/customer/`;
  static addCustomer = `${baseUrl}/product/create`;
  static updateCustomer = `${baseUrl}/product/update/`;
  static deleteCustomer = `${baseUrl}/product/delete/`;
};