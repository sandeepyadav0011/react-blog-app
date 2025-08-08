import React, { useEffect, useState } from 'react';
import './home.css';
import { useNavigate } from 'react-router-dom';
import { get, BaseUrl } from '../../Service/api';
import { useSelector } from 'react-redux';
import {useDispatch} from 'react-redux';
import { setSelectedPost } from '../../Redux/PostSlice';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [post, setPost] = useState([]);
  // console.log('post', post)

  // const user = useSelector((state) => state.auth.user);


  const handlenavigate = (post) => {
     dispatch(setSelectedPost(post));
    // Assuming you want to navigate to a post details page
    navigate(`/Blogpost`);
  };
  const getpost = async () => {
    try {
      const response = await get('/api/blog/getposts');
      const data = response.data;
      setPost(data.post || []);
      console.log(data , "this si home data");
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    getpost();
  }, []);

  return (
    <>
     {post.map((post) => (
  <div className='first-box' key={post._id}>
    <div className="entry">
      <div
        onClick={() => handlenavigate(post)}
        className="w-full h-[200px] rounded-[5px] overflow-hidden shadow-[6px_2px_16px_rgba(136,165,191,0.48),_-6px_-2px_16px_rgba(255,255,255,0.8)] cursor-pointer"
      >
        <img
          src={post.image ? `${BaseUrl}/images/${post.image}` : "default-image.png"}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text mt-2">
        <h2 className="font-bold text-lg">{post.title}</h2>

        <p className="info text-sm text-gray-600 mb-1">
          <span className="author font-medium">{post.user?.fullname || "Unknown"}</span>
          <time className="ml-2 text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</time>
        </p>

        <p className="summary text-gray-700 line-clamp-4">
          {post.desc}
        </p>

        <button
          onClick={() => handlenavigate(post)}
          className="text-blue-600 font-medium mt-2 hover:underline"
        >
          Read More
        </button>
      </div>
    </div>
  </div>
))}


    </>
  );


}

export default Home;
