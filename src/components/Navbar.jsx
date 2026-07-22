import { FaLeaf, FaBell } from "react-icons/fa";
import { HiOutlineUserCircle } from "react-icons/hi2";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center">

            <FaLeaf className="text-2xl text-green-700" />

          </div>

          <div>

            <h1 className="font-bold text-xl text-green-800">
              Ayurveda
            </h1>

            <p className="text-xs text-gray-500">
              Personalized Wellness
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-5">

          <button className="relative">

            <FaBell className="text-2xl text-gray-600" />

            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500"></span>

          </button>

          <HiOutlineUserCircle className="text-4xl text-green-700 cursor-pointer" />

        </div>

      </div>
    </nav>
  );
};

export default Navbar;