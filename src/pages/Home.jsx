import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { FaHardHat, FaChartLine, FaUsers, FaArrowRight, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section with darker gradient */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block mb-4">
              <span className="bg-yellow-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                🚀 Construction Management Simplified
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Construction Field 
              <span className="text-yellow-400"> Management</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-10 text-gray-300">
              Track projects, manage workers, and submit daily progress reports with ease.
              Streamline your construction operations in one powerful platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="inline-flex items-center justify-center bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transform hover:-translate-y-1 transition-all duration-300 group shadow-lg hover:shadow-yellow-500/25"
              >
                Get Started
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition" />
              </Link>
              
              <Link
                to="/login"
                className="inline-flex items-center justify-center bg-transparent border-2 border-gray-600 text-white px-8 py-4 rounded-lg font-semibold hover:border-yellow-500 hover:text-yellow-400 transform hover:-translate-y-1 transition-all duration-300"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>

        {/* Wave divider with dark color */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#111827"/>
          </svg>
        </div>
      </section>

      {/* Features Section with darker theme */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose BuildTrack?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Everything you need to manage your construction projects efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-xl shadow-xl hover:shadow-2xl transition group border border-gray-700">
              <div className="bg-yellow-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition">
                <FaHardHat size={32} className="text-yellow-500" />
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white">Project Tracking</h3>
              <p className="text-gray-400 leading-relaxed">
                Monitor multiple construction projects in real-time with detailed progress tracking and milestone updates.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl shadow-xl hover:shadow-2xl transition group border border-gray-700">
              <div className="bg-yellow-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition">
                <FaUsers size={32} className="text-yellow-500" />
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white">Worker Management</h3>
              <p className="text-gray-400 leading-relaxed">
                Efficiently manage worker attendance, shifts, and productivity metrics all in one place.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl shadow-xl hover:shadow-2xl transition group border border-gray-700">
              <div className="bg-yellow-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition">
                <FaChartLine size={32} className="text-yellow-500" />
              </div>
              <h3 className="font-semibold text-xl mb-3 text-white">Daily Reports</h3>
              <p className="text-gray-400 leading-relaxed">
                Submit comprehensive daily progress reports with photos and track project history seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 border-y border-gray-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to streamline your construction projects?</h2>
          <p className="text-gray-400 mb-8">Join thousands of construction managers using BuildTrack</p>
          <Link
            to="/login"
            className="inline-flex items-center bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition shadow-lg hover:shadow-yellow-500/25"
          >
            Get Started Now
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <FaHardHat className="text-yellow-500 text-xl" />
              <span className="text-white font-bold text-lg">BuildTrack</span>
            </div>
            
            <div className="flex space-x-6 mb-4 md:mb-0">
              
              <Link to="/login" className="text-gray-400 hover:text-yellow-500 transition">Login</Link>
            </div>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} BuildTrack. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}