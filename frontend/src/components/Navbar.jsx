import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-sky-600">
          Agent Management
        </h1>

        <div className="flex gap-6">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/agents">Agents</NavLink>
          <NavLink to="/upload">Upload</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;