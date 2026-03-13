import { Link } from "react-router-dom";
import { FaHardHat } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <FaHardHat className="text-yellow-500 text-2xl group-hover:text-yellow-400 transition" />
            <span className="text-xl font-bold text-white group-hover:text-yellow-400 transition">
              BuildTrack
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            
            <Link
              to="https://github.com/suraj-savle/"
              className="bg-yellow-500 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition shadow-lg hover:shadow-yellow-500/25"
            >
              Github
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}