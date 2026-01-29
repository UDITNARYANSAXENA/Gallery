// components/ImageCard.jsx
import { Link } from 'react-router-dom';

const ImageCard = ({ image, onDelete }) => {
  return (
    <div className="
      group relative bg-white dark:bg-gray-800 
      rounded-xl shadow-md hover:shadow-xl 
      overflow-hidden transition-all duration-300 
      hover:-translate-y-1 border border-gray-200 dark:border-gray-700
    ">
      {/* Image with overlay gradient on hover */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image.url}
          alt={image.title}
          className="
            w-full h-full object-cover 
            transition-transform duration-500 
            group-hover:scale-110
          "
        />
        {/* Subtle overlay gradient on hover */}
        <div className="
          absolute inset-0 bg-gradient-to-t from-black/60 via-transparent 
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
        " />
      </div>

      <div className="p-5">
        <h3 className="
          font-semibold text-lg text-gray-900 dark:text-white 
          mb-2 line-clamp-2 min-h-[3rem]
        ">
          {image.title}
        </h3>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Likes: <span className="font-medium">{image.likeCount || 0}</span>
        </p>

        <div className="flex gap-3">
          <Link
            to={`/edit/${image._id}`}
            className="
              flex-1 inline-flex items-center justify-center 
              px-4 py-2.5 text-sm font-medium 
              bg-amber-600 hover:bg-amber-700 
              text-white rounded-lg 
              transition-all duration-200 
              hover:shadow-md active:scale-95
            "
          >
            Edit
          </Link>

          <button
            onClick={() => onDelete(image._id)}
            className="
              flex-1 inline-flex items-center justify-center 
              px-4 py-2.5 text-sm font-medium 
              bg-red-600 hover:bg-red-700 
              text-white rounded-lg 
              transition-all duration-200 
              hover:shadow-md active:scale-95
            "
          >
            Delete
          </button>
        </div>
      </div>

      {/* Micro animation - shine effect (optional premium feel) */}
      <div className="
        absolute inset-0 pointer-events-none 
        bg-gradient-to-r from-transparent via-white/20 to-transparent 
        -translate-x-full group-hover:translate-x-full 
        transition-transform duration-[800ms] ease-out
      " />
    </div>
  );
};

export default ImageCard;