import Navbar from "../components/Navbar";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = projects.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "All" || p.status === status)
    );
  });

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
            <p className="text-gray-400">Manage and track your construction projects</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-8 border border-gray-700">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition placeholder-gray-400"
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition appearance-none cursor-pointer"
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="All" className="bg-gray-700">All Status</option>
                <option value="Active" className="bg-gray-700">Active</option>
                <option value="Completed" className="bg-gray-700">Completed</option>
                <option value="Planning" className="bg-gray-700">Planning</option>
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-800 rounded-xl border border-gray-700">
              <p className="text-gray-400">No projects found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}