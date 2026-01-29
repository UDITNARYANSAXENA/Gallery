// components/ImageCard.jsx
import { useAuth } from '@clerk/clerk-react';
import { useApi } from '../hooks/useApi';

const ImageCard = ({ image, refresh }) => {
  const api = useApi();
  const { userId } = useAuth();
  const isLiked = image.likes?.includes(userId);

  const handleLike = async () => {
    if (!userId) {
      alert("Please sign in to like images");
      return;
    }
    try {
      await api.post(`/api/images/like/${image._id}`);
      refresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="
      group relative bg-white dark:bg-gray-800/80 
      rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
      transition-all duration-500 ease-out
      backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/50
      hover:-translate-y-2
    ">
      {/* Image wrapper with zoom + overlay */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image.url}
          alt={image.title}
          className="
            w-full h-full object-cover 
            transition-transform duration-700 ease-out
            group-hover:scale-110
          "
        />

        {/* Gradient overlay + shine */}
        <div className="
          absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent 
          opacity-0 group-hover:opacity-100 transition-opacity duration-500
        " />

        {/* Shine effect */}
        <div className="
          absolute inset-0 pointer-events-none 
          bg-gradient-to-r from-transparent via-white/30 to-transparent 
          -translate-x-full group-hover:translate-x-full 
          transition-transform duration-1000 ease-out
        " />
      </div>

      {/* Content */}
      <div className="p-5 relative z-10">
        <h3 className="
          font-semibold text-lg text-gray-900 dark:text-white 
          truncate mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400
          transition-colors duration-300
        ">
          {image.title}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">
            {image.likeCount} {image.likeCount === 1 ? 'like' : 'likes'}
          </span>

          <button
            onClick={handleLike}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-300 active:scale-95
              ${isLiked 
                ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30 hover:bg-red-500/20' 
                : 'text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-red-500'
              }
            `}
          >
            {isLiked ? (
              <>
                <span className="text-lg animate-pulse-once">❤️</span> Liked
              </>
            ) : (
              <>
                <span className="text-lg">🤍</span> Like
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;