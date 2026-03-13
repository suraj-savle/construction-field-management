import toast from "react-hot-toast";
import ImagePreview from "./ImagePreview";

export default function ImageUploader({ images, setImages }) {

  function handleImages(e) {
    const files = Array.from(e.target.files);

    const updatedImages = [...images, ...files];

    if (updatedImages.length > 3) {
      toast.error("You can upload maximum 3 images");
      return;
    }

    setImages(updatedImages);
  }

  return (
    <div className="space-y-4">

      <label className="text-sm font-medium text-gray-300">
        Upload Photos (Max 3)
      </label>

      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer hover:bg-gray-700 transition">

        <div className="text-gray-400 text-sm">
          Click to upload or drag images
        </div>

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImages}
          className="hidden"
        />

      </label>

      {images.length > 0 && (
        <ImagePreview images={images} setImages={setImages} />
      )}

    </div>
  );
}