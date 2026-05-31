import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div className="bg-slate-900 border-b border-slate-700 px-10 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-green-400">
        Smart Grocery
      </h1>

      <div className="flex gap-6 text-gray-300">

        <Link to="/dashboard" className="hover:text-green-400">
          Dashboard
        </Link>

        <Link to="/inventory" className="hover:text-green-400">
          Inventory
        </Link>

        <Link to="/add-item" className="hover:text-green-400">
          Add Item
        </Link>

        <Link to="/shopping-list" className="hover:text-green-400">
          Shopping List
        </Link>

      </div>

    </div>

  );
}

export default Navbar;