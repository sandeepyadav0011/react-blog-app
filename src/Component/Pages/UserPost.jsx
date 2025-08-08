import React, { useEffect, useState } from 'react';
import { get,del, BaseUrl } from '../../Service/api';
import { Trash, Edit } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSelectedPost } from '../../Redux/PostSlice';
import { setUserPost } from '../../Redux/UserPostSlice';
const UserPost = () => {
  const [userPosts, setUserPosts] = useState([]);
  const navigate = useNavigate();

 const dispatch = useDispatch();


  const getUserPost = async () => {
    try {
      const response = await get('/api/userpost');
      const data = response.data;
    setUserPosts(data.posts || []);
    dispatch(setUserPost(data.posts))
      console.log(data, "this is userpost data");
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    getUserPost();
  }, []);

  const deleteHandle = async (post) => {
   setSelectedPost(post); // store in Redux

    try {
      await del(`/api/blog/delete/${post._id}`);
      setUserPosts(prev => prev.filter(p => p._id !== post._id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  }


  const UpdateHandle = async (post) => {
   dispatch(setSelectedPost(post));      
  navigate('/profile/update');   
  }

  // Placeholder handler
  const handlenavigate = (post) => {
    console.log("Navigating to:", post);
    // Implement actual navigation logic here
  };

  return (
    <>
      {userPosts.map((post) => (
        <div className='first-box' key={post._id}>
          <div className="entry">
            <div
              onClick={() => handlenavigate(post)}
              className="w-full h-[200px] rounded-[5px] overflow-hidden shadow-[6px_2px_16px_rgba(136,165,191,0.48),_-6px_-2px_16px_rgba(255,255,255,0.8)] cursor-pointer"
            >
              <img
                src={post.image ? `${BaseUrl}/images/${post.image}` : "default-image.png"}
                alt={post.title || "Post Image"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text">
              <h2>{post.title}</h2>
              <p className="info">
                <span className="author">{post.user?.fullname || "Unknown"}</span>
                <time>{new Date(post.createdAt).toLocaleString()}</time>
              </p>
              <p className="summary line-clamp-4">{post.desc}</p>
              <div className='flex justify-between '>
                <button> <Trash className="text-red-500 cursor-pointer" onClick={() => { deleteHandle(post) }} /></button>
                <button><Edit className='text-green-500 cursor-pointer' onClick={() => { UpdateHandle(post) }} /></button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default UserPost;
