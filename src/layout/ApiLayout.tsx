import { Outlet } from "react-router-dom";
import ApiMenu from "../components/ApiMenu";

const ApiLayout = () => {
  return (
    <div className="flex flex-col w-full">
      <ApiMenu />

      <main className="flex flex-1 justify-center items-start p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default ApiLayout;
