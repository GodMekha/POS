import { useState, useCallback } from "react";
import { getProductByCategoryApi, getProductApi, getProductOneApi, addProductApi, deleteProductApi, updateProductApi } from "../api/productApi";
import { toast } from "react-toastify";

export const useProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const getProduct = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getProductApi();

      if (result.data.success) {
        setCategory(result.data.data);
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Get products failed");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [])
  return { getProduct, loading, error, category };
};

export const useProductOne = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const getProductOne = useCallback(async (id) => {
    setLoading(true);
    try {
      const result = await getProductOneApi(id);

      if (result.data.success) {
        setCategory(result.data.data);
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Get ProductOne failed");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [])
  return { getProductOne, loading, error, category };
};

export const useProductByCategory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const getProductByCategory = useCallback(async (id) => {
    setLoading(true);
    try {
      const result = await getProductByCategoryApi(id);

      if (result.data.success) {
        setCategory(result.data.data);
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Get Product by category failed");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [])
  return { getProductByCategory, loading, error, category };
};

export const useAddProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const addProduct = useCallback(async (formData) => {
    setLoading(true);
    try {
      const result = await addProductApi(formData);

      if (result) {
        setCategory(result.data.data);
        toast.success('Created success');
      } else {
        setError(result.data.data.message);
        toast.error(result.data.data.message || "Create product failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { addProduct, loading, error, category };
};

export const useUpdateProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const updateProduct = useCallback(async (id, formData) => {
    setLoading(true);
    try {
      const result = await updateProductApi(id, formData);

      if (result) {
        setCategory(result.data.data);
        toast.success('Update Success');
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Update product failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { updateProduct, loading, error, category };
};

export const useDeleteProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const deleteProduct = useCallback(async (id) => {
    setLoading(true);
    try {
      const result = await deleteProductApi(id);

      if (result.data.success) {
        setCategory(result.data.data);
        toast.success('Delete Success');
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Delete product failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { deleteProduct, loading, error, category };
};