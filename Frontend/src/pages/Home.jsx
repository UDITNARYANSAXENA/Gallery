// pages/Home.jsx
import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import ImageCard from '../components/ImageCard';
import Sidebar from '../components/Sidebar';

const Home = () => {
  const [images, setImages] = useState([]);
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const api = useApi();

  const fetchImages = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/api/images?sort=${sort}`);
      setImages(res.data || []);
    } catch (err) {
      console.error('Failed to fetch images:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [sort]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar – collapsible on mobile */}
        <Sidebar setSort={setSort} currentSort={sort} />

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
            {/* Header + Sort (mobile version) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Image Gallery
              </h1>

              {/* Sort dropdown visible only on mobile (sidebar handles large screens) */}
              <div className="lg:hidden flex items-center gap-4 bg-white dark:bg-gray-800/80 px-5 py-3 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="
                    bg-transparent border-none focus:ring-0 
                    text-gray-900 dark:text-white font-medium cursor-pointer
                  "
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>

            {/* Gallery / Loading / Empty */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-gray-200 dark:bg-gray-800/50 rounded-2xl aspect-[4/5] animate-pulse"
                  />
                ))}
              </div>
            ) : images.length === 0 ? (
              <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
                <div className="text-8xl mb-6 opacity-60">🖼️</div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  No images yet
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md mb-8">
                  The gallery is currently empty. Come back later or be the first to upload something!
                </p>
              </div>
            ) : (
              <div
                className="
                  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                  gap-6 md:gap-8 animate-fade-in
                "
              >
                {images.map((img, index) => (
                  <div
                    key={img._id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <ImageCard image={img} refresh={fetchImages} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;