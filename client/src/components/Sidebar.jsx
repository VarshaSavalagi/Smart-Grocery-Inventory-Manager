import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-[250px] bg-slate-900 border-r border-slate-800 p-6">

      <h1 className="text-3xl font-bold text-green-400 mb-10">
        GroceryAI
      </h1>

      <div className="flex flex-col gap-5 text-lg">

        <Link
          to="/dashboard"
          className="hover:text-green-400 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/inventory"
          className="hover:text-green-400 transition"
        >
          Inventory
        </Link>

        <Link
          to="/add-item"
          className="hover:text-green-400 transition"
        >
          Add Item
        </Link>

        <Link
          to="/shopping-list"
          className="hover:text-green-400 transition"
        >
          Shopping List
        </Link>

      </div>

    </div>

  );
}

export default Sidebar;