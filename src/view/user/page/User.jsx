import React from 'react';
import { 
  FiFilter, FiUpload, FiPlus, FiMoreHorizontal, 
  FiChevronLeft, FiChevronRight, FiChevronDown 
} from 'react-icons/fi';

const Users = () => {
  const products = [
    { name: 'Cherry Delight', phoneNum: '20 5555 8888', shopName: 'Chicken 1', package: 'Monthly', stock: '2', type: 'Dessert', status: 'Pending', color: 'orange' },
    { name: 'Kiwi', phoneNum: '20 3456 1548', shopName: 'Chicken 2', package: 'Yearly', stock: '3', type: 'Fruits', status: 'Active', color: 'green' },
    { name: 'Mango Magic', phoneNum: '20 6666 8888', shopName: 'Chicken 3', package: 'Monthly', stock: '1', type: 'Ice Cream', status: 'Inactive', color: 'red' },
    { name: 'Joy Care', phoneNum: '20 6666 8888', shopName: 'Chicken 4', package: 'Monthly', stock: '1', type: 'Care', status: 'On Sale', color: 'blue' },
    { name: 'Blueberry Bliss', phoneNum: '20 6666 8888', shopName: 'Chicken 5', package: 'Yearly', stock: '2', type: 'Dessert', status: 'Bouncing', color: 'purple' },
    // ສາມາດເພີ່ມຂໍ້ມູນອື່ນໆໄດ້ທີ່ນີ້...
  ];

  const getStatusClass = (color) => {
    const colors = {
      orange: 'bg-orange-100 text-orange-500',
      green: 'bg-green-100 text-green-500',
      red: 'bg-red-100 text-red-500',
      blue: 'bg-blue-100 text-blue-500',
      purple: 'bg-purple-100 text-purple-500',
    };
    return colors[color] || 'bg-gray-100 text-gray-500';
  };

  return (
    <main className="flex-1 p-8 bg-white m-6 rounded-[32px] shadow-sm overflow-hidden">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Customer List</h1>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500 mr-2">
            Showing 
            <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-md cursor-pointer">
              10 <FiChevronDown />
            </div>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <FiFilter /> Filter
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <FiUpload /> Export
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            <FiPlus /> Add New Customer
          </button>
        </div>
      </header>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-slate-400 text-sm font-medium">
              <th className="pb-4 pl-4 cursor-pointer hover:text-slate-600">Name ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Phone Number ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Package ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Shop Name ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Total Package ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Location ↕</th>
              <th className="pb-4 cursor-pointer hover:text-slate-600">Status ↕</th>
              <th className="pb-4 text-center">Action ↕</th>
            </tr>
          </thead>
          <tbody className="text-slate-600 text-sm">
            {products.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 pl-4 border-t border-slate-50">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-700">{item.name}</span>
                  </div>
                </td>
                <td className="py-4 border-t border-slate-50 text-slate-400">{item.phoneNum}</td>
                <td className="py-4 border-t border-slate-50 font-medium">{item.package}</td>
                <td className="py-4 border-t border-slate-50 font-medium">{item.shopName}</td>
                <td className="py-4 border-t border-slate-50">{item.stock}</td>
                <td className="py-4 border-t border-slate-50">{item.type}</td>
                <td className="py-4 border-t border-slate-50">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${getStatusClass(item.color)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-4 border-t border-slate-50 text-center">
                  <button className="text-slate-300 hover:text-slate-600 text-xl px-2">
                    <FiMoreHorizontal />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <footer className="flex items-center justify-between mt-8 text-sm text-slate-400 px-2">
        <button className="flex items-center gap-1 hover:text-slate-600">
          <FiChevronLeft /> Previous
        </button>
        
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((page) => (
            <button 
              key={page} 
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors
                ${page === 3 ? 'bg-blue-600 text-white' : 'hover:bg-slate-100'}`}
            >
              0{page}
            </button>
          ))}
          <span>...</span>
          <button className="w-8 h-8 hover:bg-slate-100 rounded-md">10</button>
          <button className="w-8 h-8 hover:bg-slate-100 rounded-md">11</button>
        </div>

        <button className="flex items-center gap-1 hover:text-slate-600">
          Next <FiChevronRight />
        </button>
      </footer>
    </main>
  );
};

export default Users;