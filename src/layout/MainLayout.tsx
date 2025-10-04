import { Outlet } from "react-router-dom";
import Menu from "../components/Menu";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 text-black min-w-screen">
      <Menu />

      <main className="flex flex-1 justify-center items-start p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
