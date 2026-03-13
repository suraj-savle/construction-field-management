import { FaTrash } from "react-icons/fa";

export default function ImagePreview({ images, setImages }) {

  function removeImage(index) {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
  }

  return (
    <div className="grid grid-cols-3 gap-3">

      {images.map((img, i) => {

        const preview = URL.createObjectURL(img);

        return (
          <div key={i} className="relative group">

            <img
              src={preview}
              alt="preview"
              className="h-24 w-full object-cover rounded-lg shadow"
            />

            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <FaTrash size={12} />
            </button>

          </div>
        );
      })}

    </div>
  );
}