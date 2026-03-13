import Navbar from "../components/Navbar";
import { useState } from "react";
import toast from "react-hot-toast";
import ImageUploader from "../components/ImageUploader";
import { FaCloudSun, FaHardHat, FaClipboardList, FaCalendarAlt } from "react-icons/fa";

export default function DPRForm() {
  const [formData, setFormData] = useState({
    date: "",
    weather: "",
    work: "",
    workers: "",
  });

  const [images, setImages] = useState([]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.date || !formData.weather || !formData.work || !formData.workers) {
      toast.error("Please fill all fields");
      return;
    }

    const data = {
      ...formData,
      images,
    };

    console.log("DPR DATA:", data);

    toast.success("DPR submitted successfully");

    setFormData({
      date: "",
      weather: "",
      work: "",
      workers: "",
    });

    setImages([]);
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-900 py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
              Daily Progress Report
            </h1>
            <p className="text-gray-400">
              Submit construction site progress with details and images
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-700"
          >
            <div className="h-2 bg-gradient-to-r from-yellow-500 to-orange-500"></div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Date + Weather */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Date Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-300 mb-2 block">
                    <FaCalendarAlt className="inline mr-2 text-yellow-500" />
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  />
                </div>

                {/* Weather Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-300 mb-2 block">
                    <FaCloudSun className="inline mr-2 text-yellow-500" />
                    Weather
                  </label>
                  <div className="relative">
                    <FaCloudSun className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg" />
                    <select
                      name="weather"
                      value={formData.weather}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition appearance-none"
                    >
                      <option value="" className="bg-gray-700">Select Weather</option>
                      <option value="Sunny" className="bg-gray-700">☀️ Sunny</option>
                      <option value="Cloudy" className="bg-gray-700">☁️ Cloudy</option>
                      <option value="Rainy" className="bg-gray-700">🌧️ Rainy</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Work description */}
              <div>
                <label className="text-sm font-semibold text-gray-300 mb-2 block">
                  <FaClipboardList className="inline mr-2 text-yellow-500" />
                  Work Description
                </label>
                <div className="relative">
                  <FaClipboardList className="absolute left-3 top-4 text-gray-500 text-lg" />
                  <textarea
                    name="work"
                    value={formData.work}
                    onChange={handleChange}
                    placeholder="Describe today's work in detail..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition h-32 resize-none placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Workers */}
              <div>
                <label className="text-sm font-semibold text-gray-300 mb-2 block">
                  <FaHardHat className="inline mr-2 text-yellow-500" />
                  Worker Count
                </label>
                <div className="relative">
                  <FaHardHat className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg" />
                  <input
                    type="number"
                    name="workers"
                    value={formData.workers}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition placeholder-gray-400"
                    placeholder="Enter number of workers"
                    min="0"
                  />
                </div>
              </div>

              {/* Images */}
              <div className="border-t border-gray-700 pt-6">
                <label className="text-sm font-semibold text-gray-300 mb-2 block">
                  Site Photos
                </label>
                <ImageUploader images={images} setImages={setImages} />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold py-4 rounded-xl shadow-lg hover:from-yellow-600 hover:to-orange-600 transform hover:scale-[1.02] transition-all duration-300 focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                Submit Daily Progress Report
              </button>
            </div>
          </form>

          {/* Summary Card */}
          {formData.work && (
            <div className="mt-6 bg-gray-800 rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 border border-gray-700">
              <h3 className="font-semibold text-white mb-2">Preview Summary</h3>
              <div className="space-y-1 text-sm text-gray-400">
                <p><span className="font-medium text-gray-300">Date:</span> {formData.date || 'Not set'}</p>
                <p><span className="font-medium text-gray-300">Weather:</span> {formData.weather || 'Not set'}</p>
                <p><span className="font-medium text-gray-300">Workers:</span> {formData.workers || '0'}</p>
                <p><span className="font-medium text-gray-300">Images:</span> {images.length} selected</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}