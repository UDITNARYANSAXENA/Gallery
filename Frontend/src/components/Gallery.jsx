// components/Gallery.jsx
import ImageCard from './ImageCard'; // assuming you have the modern ImageCard we made earlier

const Gallery = ({ images, loading, likeImage }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl aspect-[4/5] animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!images?.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="text-7xl mb-6 opacity-70">🖼️</div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">
          No images found
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          Try changing the sort option or come back later when new images are added.
        </p>
      </div>
    );
  }

  return (
    <div className="
      grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
      gap-6 md:gap-8
      animate-fade-in
    ">
      {images.map((img, index) => (
        <div
          key={img._id}
          className="animate-slide-up"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <ImageCard
            image={img}
            onLike={() => likeImage(img._id)} // renamed prop for clarity
          />
        </div>
      ))}
    </div>
  );
};

export default Gallery;