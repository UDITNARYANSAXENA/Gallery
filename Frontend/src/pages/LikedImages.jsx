// pages/LikedImages.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { useApi } from '../hooks/useApi';
import ImageCard from '../components/ImageCard';

const LikedImages = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const api = useApi();
  const { userId } = useAuth();

  const fetchLiked = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await api.get('/api/images');
      const liked = res.data.filter(img => img.likes?.includes(userId));
      setImages(liked);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiked();
  }, [userId]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-10 tracking-tight">
          Liked Images
        </h1>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 dark:bg-gray-800/50 rounded-2xl aspect-[4/5] animate-pulse" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
              You haven't liked any images yet 💔
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              Explore the gallery and tap ❤️ on your favorites!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {images.map((img, index) => (
              <div
                key={img._id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <ImageCard image={img} refresh={fetchLiked} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedImages;