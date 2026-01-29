// pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import UploadForm from '../components/UploadForm';
import ImageCard from '../components/ImageCard';
import { useApi } from '../hooks/useApi';
import Navbar from '../components/Navbar';
import { useUser } from '@clerk/clerk-react';

const Dashboard = () => {
  const [images, setImages] = useState([]);
  const api = useApi();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;

    const fetchImages = async () => {
      try {
        const res = await api.get('/api/images');
        setImages(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchImages();
  }, [isLoaded, user]);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      await api.delete(`/api/images/${id}`);
      setImages((prev) => prev.filter((img) => img._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete image');
    }
  };

  if (!isLoaded) return <div className="min-h-screen flex items-center justify-center text-xl">Loading...</div>;

  if (user?.publicMetadata?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-red-600 font-medium">
        Access Denied — Admin Only
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Image Management Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Upload, edit, and organize your media library
          </p>
        </header>

        <UploadForm setImages={setImages} />

        {images.length === 0 ? (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            No images yet. Start by uploading your first image above.
          </div>
        ) : (
          <div className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
            gap-6 md:gap-8
          ">
            {images.map((img) => (
              <ImageCard key={img._id} image={img} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;