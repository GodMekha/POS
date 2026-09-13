import { useState, useCallback } from "react";
import { getCategoryApi, addCategoryApi, updateCategoryApi, deleteCategoryApi, getCategoryOneApi } from "../api/categoryApi";
import { toast } from "react-toastify";

export const useCategory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const getCategory = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getCategoryApi();

      if (result.data.success) {
        setCategory(result.data.data.data);
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Get category failed");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [])
  return { getCategory, loading, error, category };
};

export const useCategoryOne = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const getCategoryOne = useCallback(async (id) => {
    setLoading(true);
    try {
      const result = await getCategoryOneApi(id);

      if (result.data.success) {
        setCategory(result.data.data);
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Get categoryOne failed");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [])
  return { getCategoryOne, loading, error, category };
};

export const useAddCategory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const addCategory = useCallback(async (formData) => {
    setLoading(true);
    try {
      const result = await addCategoryApi(formData);

      if (result) {
        setCategory(result.data.data);
        toast.success('Created success');
      } else {
        setError(result.data.data.message);
        toast.error(result.data.data.message || "Create category failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { addCategory, loading, error, category };
};

export const useUpdateCategory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const updateCategory = useCallback(async (id, formData) => {
    setLoading(true);
    try {
      const result = await updateCategoryApi(id, formData);

      if (result) {
        setCategory(result.data.data);
        toast.success('Update Success');
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Update category failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { updateCategory, loading, error, category };
};

export const useDeleteCategory = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(null);

  const deleteCategory = useCallback(async (id) => {
    setLoading(true);
    try {
      const result = await deleteCategoryApi(id);

      if (result.data.success) {
        setCategory(result.data.data);
        toast.success('Delete Success');
      } else {
        setError(result.data.message);
        toast.error(result.data.message || "Delete category failed");
      }
    } catch (error) {
      setError(error.message);
      toast.error(`Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [])
  return { deleteCategory, loading, error, category };
};