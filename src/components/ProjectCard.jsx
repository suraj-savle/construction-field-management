import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

export default function ProjectCard({ project }) {
  const navigate = useNavigate();

  const statusColors = {
    Active: "bg-green-900/50 text-green-400 border-green-700",
    Completed: "bg-blue-900/50 text-blue-400 border-blue-700",
    Planning: "bg-yellow-900/50 text-yellow-400 border-yellow-700",
  };

  return (
    <div
      onClick={() => navigate(`/dpr/${project.id}`)}
      className="bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-700 hover:border-yellow-600 group"
    >
      <div className="h-1 bg-gradient-to-r from-yellow-500 to-orange-500"></div>
      
      <div className="p-6">
        <h3 className="font-semibold text-lg mb-3 text-white group-hover:text-yellow-400 transition">
          {project.name}
        </h3>

        <div className="space-y-2">
          <p className="flex items-center gap-2 text-sm text-gray-400">
            <FaMapMarkerAlt className="text-yellow-500" />
            {project.location}
          </p>

          <p className="flex items-center gap-2 text-sm text-gray-400">
            <FaCalendarAlt className="text-yellow-500" />
            Start: {project.startDate}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${statusColors[project.status] || "bg-gray-700 text-gray-300 border-gray-600"}`}>
            {project.status}
          </span>
          
          <span className="text-sm text-yellow-500 opacity-0 group-hover:opacity-100 transition">
            View Details →
          </span>
        </div>
      </div>
    </div>
  );
}