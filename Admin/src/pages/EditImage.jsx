// pages/EditImage.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';

const EditImage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const api = useApi();

  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [originalTitle, setOriginalTitle] = useState('');

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await api.get(`/api/images/${id}`);
        setTitle(res.data.title);
        setOriginalTitle(res.data.title);
        setPreview(res.data.url);
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert('Could not load image');
        setLoading(false);
        navigate('/');
      }
    };
    fetchImage();
  }, [id, navigate]);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);

    const formData = new FormData();
    formData.append('title', title.trim());

    if (file) {
      formData.append('image', file);
    }

    try {
      await api.put(`/api/images/${id}`, formData);
      alert('Image updated successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Failed to update image');
    } finally {
      setUpdating(false);
    }
  };

  const hasChanges = title.trim() !== originalTitle.trim() || !!file;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
          <div className="h-4 w-48 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 
          overflow-hidden
        ">
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Edit Image
              </h1>
              <button
                onClick={() => navigate('/')}
                className="
                  text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white
                  transition-colors flex items-center gap-1 text-sm
                "
              >
                ← Back to Dashboard
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Preview & Upload */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Current / New Preview
                  </label>
                  <div className="
                    aspect-video rounded-xl overflow-hidden 
                    border-2 border-gray-200 dark:border-gray-700 
                    bg-gray-100 dark:bg-gray-900 shadow-inner
                  ">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400">
                        No preview available
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Replace Image (optional)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="
                        block w-full text-sm text-gray-500 
                        file:mr-4 file:py-2.5 file:px-5
                        file:rounded-lg file:border-0
                        file:text-sm file:font-semibold
                        file:bg-blue-50 file:text-blue-700
                        hover:file:bg-blue-100
                        dark:file:bg-blue-950 dark:file:text-blue-300
                        transition
                      "
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="
                        w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white
                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                        transition-all duration-200
                      "
                      placeholder="Update image title"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="
                    flex-1 py-3 px-6 rounded-xl font-medium
                    bg-gray-200 hover:bg-gray-300 
                    dark:bg-gray-700 dark:hover:bg-gray-600
                    text-gray-800 dark:text-gray-200
                    transition-all duration-200
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating || !hasChanges}
                  className={`
                    flex-1 py-3 px-6 rounded-xl font-semibold text-white
                    transition-all duration-300 shadow-md
                    ${updating || !hasChanges
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:scale-[0.98]'
                    }
                  `}
                >
                  {updating ? (
                    <div className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z" />
                      </svg>
                      Saving...
                    </div>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditImage;