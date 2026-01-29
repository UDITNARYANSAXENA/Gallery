// components/UploadForm.jsx
import { useState } from 'react';
import { useApi } from '../hooks/useApi';

const UploadForm = ({ setImages }) => {
  const api = useApi();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !title.trim()) return alert('Please provide both file and title');

    setUploading(true);

    const formData = new FormData();
    formData.append('image', file);
    formData.append('title', title);

    try {
      const res = await api.post('/api/images/upload', formData);
      setImages((prev) => [res.data, ...prev]);
      setFile(null);
      setTitle('');
      setPreview(null);
      alert('Image uploaded successfully!');
    } catch (err) {
      alert(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="
      bg-white dark:bg-gray-800 
      rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 
      p-6 md:p-8 mb-10 transition-all duration-300
    ">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Upload New Image
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preview area */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Image Preview
            </label>
            <div className="
              border-2 border-dashed border-gray-300 dark:border-gray-600 
              rounded-xl overflow-hidden aspect-video 
              flex items-center justify-center bg-gray-50 dark:bg-gray-900/50
            ">
              {preview ? (
                <img src={preview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400">No image selected</span>
              )}
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Choose Image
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
                  file:bg-indigo-50 file:text-indigo-700
                  hover:file:bg-indigo-100
                  dark:file:bg-indigo-950 dark:file:text-indigo-300
                "
                required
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
                  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                  transition-all duration-200
                "
                placeholder="Give your image a meaningful title"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className={`
            w-full py-3.5 px-6 rounded-xl font-semibold text-white text-lg
            transition-all duration-300 shadow-md
            ${uploading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl active:scale-[0.98]'
            }
          `}
        >
          {uploading ? (
            <div className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z" />
              </svg>
              Uploading...
            </div>
          ) : (
            'Upload Image'
          )}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;