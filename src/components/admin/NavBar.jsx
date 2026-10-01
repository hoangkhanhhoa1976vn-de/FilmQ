import { GoTriangleUp } from "react-icons/go";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { MdApps } from "react-icons/md";
import { LISTMENU } from "../../utils/Contants";
import { useState } from "react";
import { Link } from "react-router-dom";

function NavBar() {
    const [show,setShow] = useState(null);
  return (
    <div className="h-screen w-64 bg-slate-900 text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-700 pb-4">
        <h1 className="text-xl font-bold text-red-500">FILMQ ADMIN</h1>
        <IoMdCloseCircleOutline
          size={24}
          className="cursor-pointer text-slate-400 hover:text-red-500"
        />
      </div>

      {/* Menu */}
      <ul className="mt-6 space-y-2">
        <li className="flex items-center gap-3 p-3 rounded-xl bg-red-600 cursor-pointer">
          <MdApps size={20} />
          <p>Dashboard</p>
        </li>

       

        {LISTMENU.map((item, index) => (
          <div>
            <li onClick={() => setShow(index == show ? null : index)} className="flex items-center justify-between p-3 rounded-xl text-slate-300 hover:bg-slate-800 cursor-pointer transition">
              <div className="flex items-center gap-3">
                {item.icon}
                <p>{item.title}</p>
              </div>
              <GoTriangleUp />
            </li>
            {index == show && item.subMenu.map((p) => (
              <Link to={p.path} className="flex items-center justify-between p-3 rounded-xl text-slate-300 hover:bg-slate-800 cursor-pointer transition">
                <p>{p.name}</p>
              </Link>
            ))}
          </div>
        ))}
      </ul>
    </div>
  );
}

export default NavBar;
