import React, { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import defaultImage from '../../assets/images.jpeg';
import { useNavigate } from 'react-router-dom';
import { post } from "../../Service/api";
import { toast } from "react-toastify";
const Createblog = () => {
  const [imagePreview, setImagePreview] = useState(defaultImage);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
// submint button
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !file) {
      toast("Please fill in all fields and upload an image.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("desc", description);
      formData.append("postimage", file);

      const response = await post('/api/blog/create', formData);
    //   console.log("Blog posted:", response);
      navigate('/');
    } catch (error) {
     toast.error("Failed to post blog:", error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 sm:p-6 rounded-xl shadow-lg w-full sm:w-[500px] lg:w-[700px] space-y-6"
      >
        {/* Banner Section, here you can upload image through plus icon */}
        <div className="h-[180px] sm:h-[200px] w-full bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
          <img
            src={imagePreview}
            alt="Uploaded preview"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Upload + Title */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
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
            className="w-full sm:flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Blog Description */}
        <textarea
          placeholder="Describe your blog project here..."
          rows="6"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 cursor-pointer rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Post Blog
        </button>
      </form>
    </div>
  );
};

export default Createblog;
