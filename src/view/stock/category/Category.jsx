import React, { useEffect, useState } from 'react';
import {
  useCategory,
  useAddCategory,
  useUpdateCategory,
  useDeleteCategory
} from '../../../hook/categoryHook';

const CategoryPage = () => {
  const { getCategory, category: categories = [], loading } = useCategory();
  const { addCategory, loading: addLoading } = useAddCategory();
  const { updateCategory, loading: updateLoading } = useUpdateCategory();
  const { deleteCategory } = useDeleteCategory();

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: null,
  });

  useEffect(() => {
    getCategory();
  }, [getCategory]);

  // Open Add Modal
  const handleOpenAddModal = () => {
    setIsEditing(false);
    setCurrentId(null);

    setFormData({
      name: '',
      description: '',
      image: null,
    });

    setIsOpenModal(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (cat) => {
    setIsEditing(true);
    setCurrentId(cat.category_id);

    setFormData({
      name: cat.name || '',
      description: cat.description || '',
      image: null,
    });

    setIsOpenModal(true);
  };

  // Insert / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append('name', formData.name);
    data.append('description', formData.description);

    if (formData.image) {
      data.append('icon', formData.image);
    }

    if (isEditing) {
      await updateCategory(currentId, data);
    } else {
      await addCategory(data);
    }

    setIsOpenModal(false);
    getCategory();
  };

  // Delete
  const handleDelete = async (id) => {
    console.log("DELETE ID:", id);

    if (
      window.confirm(
        'ທ່ານຕ້ອງການລຶບຂໍ້ມູນນີ້ແທ້ບໍ?'
      )
    ) {
      await deleteCategory(id);
      getCategory();
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          ຈັດການໝວດໝູ່ (Categories)
        </h1>

        <button
          onClick={handleOpenAddModal}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          + ເພີ່ມໝວດໝູ່ໃໝ່
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-4 text-gray-500">
          ກຳລັງໂຫຼດຂໍ້ມູນ...
        </div>
      )}

      {/* Category Table */}
      {!loading && (
        <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">

            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ລຳດັບ
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ຮູບພາບ
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ຊື່ໝວດໝູ່
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ລາຍລະອຽດ
                </th>

                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  ການຈັດການ
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">

              {Array.isArray(categories) &&
                categories.map((cat, index) => (
                  <tr
                    key={cat.category_id}
                    className="hover:bg-gray-50"
                  >

                    {/* Index */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {index + 1}
                    </td>

                    {/* Icon */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {cat.icon ? (
                        <img
                          src={cat.icon}
                          alt={cat.name}
                          className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-400">
                          No image
                        </div>
                      )}
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {cat.name}
                    </td>

                    {/* Description */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {cat.description || '-'}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">

                      <button
                        onClick={() => handleOpenEditModal(cat)}
                        className="text-amber-600 hover:text-amber-900 bg-amber-50 px-3 py-1 rounded"
                      >
                        ແກ້ໄຂ
                      </button>

                      <button
                        onClick={() => handleDelete(cat.category_id)}
                        className="text-red-600 hover:text-red-900 bg-red-50 px-3 py-1 rounded"
                      >
                        ລຶບ
                      </button>

                    </td>
                  </tr>
                ))}

              {(!categories || categories.length === 0) && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    ບໍ່ມີຂໍ້ມູນໝວດໝູ່
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isOpenModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-lg max-w-md w-full p-6">

            <h2 className="text-xl font-bold mb-4">
              {isEditing
                ? 'ແກ້ໄຂໝວດໝູ່'
                : 'ເພີ່ມໝວດໝູ່ໃໝ່'}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ຊື່ໝວດໝູ່
                </label>

                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ລາຍລະອຽດ
                </label>

                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ຮູບພາບ
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      image: e.target.files[0],
                    })
                  }
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-2 pt-4">

                <button
                  type="button"
                  onClick={() => setIsOpenModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  ຍົກເລີກ
                </button>

                <button
                  type="submit"
                  disabled={addLoading || updateLoading}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                >
                  {addLoading || updateLoading
                    ? 'ກຳລັງບັນທຶກ...'
                    : 'ບັນທຶກ'}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default CategoryPage;