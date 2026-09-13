import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Settings,
  ChevronLeft,
  ChevronDown,
  Menu,
  LogOut,
  ChartLine,
  FilePlusCorner,
  UserKey,
  Footprints,
  PackageOpen,
  BellRing,
  FileText,
} from "lucide-react";

const SideBarComponents = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme] = useState(localStorage.getItem("theme") || "light");
  const [isSettingOpen, setIsSettingOpen] = useState(false);

  const menus = [
    { name: "ໜ້າຫຼັກ", icon: LayoutDashboard, page: "/" },
    { name: "Category", icon: LayoutDashboard, page: "/category" },
    { name: "ຂໍ້ມູນລູກຄ້າ", icon: User, page: "/user" },
    { name: "ການຂາຍ", icon: ChartLine, page: "/seller" },
    { name: "ລາຍງານ", icon: FileText, page: "/user" },
    { name: "ການຕໍ່ສັນຍາ", icon: FilePlusCorner, page: "/contract" },
    { name: "login", icon: FilePlusCorner, page: "/login" },
    { 
      name: "ຕັ້ງຄ່າ", 
      icon: Settings, 
      submenu: true,
      submenuItems: [
        { name: "package", icon: PackageOpen, page: "/setting-general" },
        { name: "ການເຄື່ອນໄຫວ", icon: Footprints, page: "/setting-logs" },
        { name: "ແຈ້ງເຕືອນ", icon: BellRing, page: "/setting-logs" },
        { name: "ສິດເຂົ້າໃຊ້", icon: UserKey, page: "/role" },
      ]
    },
  ];

  return (
    <aside
      /* Changed to h-screen and sticky/fixed behavior */
      className={`h-screen sticky top-0 ${isOpen ? "w-64" : "w-20"} duration-300 p-5 pt-8 flex flex-col transition-all border-r border-gray-200 
      ${theme === "light" ? "bg-white" : "bg-slate-900"}`}
    >
      

      {/* Logo Section (Fixed Height) */}
      <div className="flex gap-x-4 items-center mb-6 px-2 shrink-0">
        <div className="bg-blue-600 p-1.5 rounded-lg text-white shrink-0">
          <LayoutDashboard size={22} />
        </div>
        <h1 className={`text-gray-800 font-bold text-xl duration-200 origin-left ${!isOpen && "scale-0 hidden"}`}>
          LaoAdmin
        </h1>
      </div>

      <p className={`text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider ${!isOpen && "hidden"}`}>General</p>

      {/* Menu List (Scrollable only if necessary) */}
      <nav className="flex-1 overflow-y-auto no-scrollbar overflow-x-hidden">
        <ul className="space-y-1">
          {menus.map((menu, index) => (
            <div key={index}>
              <li
                onClick={() => {
                  if (menu.submenu) {
                    setIsSettingOpen(!isSettingOpen);
                    if(!isOpen) setIsOpen(true);
                  } else {
                    navigate(menu.page);
                  }
                }}
                className={`flex items-center justify-between p-2.5 cursor-pointer rounded-xl transition-all group relative
                  ${location.pathname === menu.page ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-blue-500"}`}
              >
                <div className="flex items-center gap-x-4">
                  <menu.icon size={20} className="shrink-0" />
                  <span className={`font-medium whitespace-nowrap duration-200 ${!isOpen && "opacity-0 hidden"}`}>
                    {menu.name}
                  </span>
                </div>

                {menu.submenu && isOpen && (
                  <ChevronDown size={16} className={`duration-300 ${isSettingOpen && "rotate-180"}`} />
                )}

                {!isOpen && (
                  <span className="absolute left-14 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none">
                    {menu.name}
                  </span>
                )}
              </li>

              {/* Render Submenu */}
              {menu.submenu && isSettingOpen && isOpen && (
                <ul className="ml-4 mt-1 border-l-2 border-gray-100 pl-2 transition-all duration-300">
                  {menu.submenuItems.map((subItem, subIndex) => (
                    <li
                      key={subIndex}
                      onClick={() => navigate(subItem.page)}
                      className={`flex items-center gap-x-3 p-2 my-0.5 cursor-pointer rounded-lg transition-all
                        ${location.pathname === subItem.page ? "text-blue-600 font-semibold bg-blue-50/50" : "text-gray-500 hover:text-blue-500 hover:bg-gray-50"}`}
                    >
                      <subItem.icon size={16} />
                      <span className="text-sm">{subItem.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </ul>
      </nav>

      {/* Logout (Fixed at Bottom) */}
      <div className="border-t border-gray-100 pt-4 mt-auto shrink-0">
        <button className="flex items-center gap-x-4 p-3 w-full text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
          <LogOut size={20} />
          <span className={`font-medium ${!isOpen && "hidden"}`}>ອອກຈາກລະບົບ</span>
        </button>
      </div>
    </aside>
  );
};

export default SideBarComponents;