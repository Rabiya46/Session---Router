import { NavLink } from "react-router-dom";

const Menu = () => {
  return (
    <div className="bg-slate-800 text-white flex flex-col gap-5 w-64 p-5">
      <NavLink to="/" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          Home
        </span>
      </NavLink>

      <NavLink to="/about" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          About
        </span>
      </NavLink>

      <NavLink to="/api" className="group">
        <span className="group-[.active]:text-yellow-400 hover:text-amber-600">
          Api
        </span>
      </NavLink>
    </div>
  );
};

export default Menu;
