import React, { useState, useEffect } from 'react';
import { PlusIcon } from "@heroicons/react/24/outline";
import { useSelector } from 'react-redux';
import { patch } from '../../Service/api';
import { useNavigate } from 'react-router-dom';

const UpdatePost = () => {
  const navigate = useNavigate();
  const post = useSelector((state) => state.post.selectedPost);

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setDesc(post.desc);
      setImagePreview(post.imageUrl); // adjust this according to your backend image URL field
    }
  }, [post]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('desc', desc);
      if (image) formData.append('postimage', image);

      const response = await patch(`/api/blog/update/${post._id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Updated:', response.data);
      navigate('/');
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-[700px] space-y-6"
      >
        {/* Banner Preview */}
        <div className="h-[200px] w-full bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Uploaded preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500">No Image</span>
          )}
        </div>

        {/* Upload + Title */}
        <div className="flex items-center gap-4">
          <label
            htmlFor="imageUpload"
            className="cursor-pointer flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
          >
            <PlusIcon className="h-6 w-6" />
          </label>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <input
            type="text"
            placeholder="Enter blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Description */}
        <textarea
          placeholder="Describe your blog project here..."
          rows="6"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 cursor-pointer rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Update Blog
        </button>
      </form>
    </div>
  );
};

export default UpdatePost;
