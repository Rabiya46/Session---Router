import { NavLink } from "react-router-dom";

const ApiMenu = () => {
  return (
    <div className="bg-slate-200 text-black flex gap-5 w-full p-5 justify-around">
      <NavLink to="/api/posts" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          Posts
        </span>
      </NavLink>

      <NavLink to="/api/comments" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          Comments
        </span>
      </NavLink>

      <NavLink to="/api/users" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          Users
        </span>
      </NavLink>
    </div>
  );
};

export default ApiMenu;
