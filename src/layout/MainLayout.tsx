import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/shared/Sidebar";
import Navbar from "../components/shared/Navbar";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = isSidebarOpen ? 250 : 68;

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden">
      {/* Navbar - uses same toggle and state */}
      <Navbar
        toggleSidebar={toggleSidebar}
      />

      {/* Content */}
      <div className="flex flex-1 overflow-hidden gap-1">
        {/* Sidebar */}
        <div
          className="transition-all duration-300 pl-1 rounded-tr-xl  shadow-[0px_0px_10px_rgba(0,0,0,0.15)] "
          style={{ width: `${sidebarWidth}px` }}
        >
          <Sidebar isOpen={isSidebarOpen} />
        </div>

        {/* Main Page */}
        <div className="flex-1 overflow-y-auto hide-scrollbar rounded-tl-xl mb-1 mt-2">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLayout