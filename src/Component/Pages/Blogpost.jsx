import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import { get, post, del, BaseUrl } from "../../Service/api";
import { Trash } from "lucide-react";
import './BlogPost.css';
import { toast } from 'react-toastify';


const Blogpost = () => {
  const Banner = useSelector((state) => state.post.selectedPost);
  const user = useSelector((state) => state.auth.user);
  const id = Banner?._id;

  const [singlepost, setSinglepost] = useState(null);
  const [comment, setcomment] = useState("");

  const singlePost = async (id) => {
    try {
      const response = await get(`/api/public/singlepost/${id}`);
      setSinglepost(response.data.post);
    } catch (error) {
      toast.error("Error fetching single post:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

  
    if (!comment.trim()) return;

    try {
      const response = await post("/api/comment", {
        postId: id,
        userId: user._id,
        comment: comment,
      });

      if (response.data.success) {
        setcomment("");
        singlePost(id); 
      }
    } catch (error) {
    toast.error("Failed to post comment:", error);
    }
  };

  const deleteHandle = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;

    try {
      const response = await del(`/api/comment/${id}/${commentId}`);
      if (response.data.success) {
        singlePost(id); 
      }
    } catch (error) {
      toast.error("Failed to delete comment:", error);
    }
  };

  useEffect(() => {
    if (id) {
      singlePost(id);
    }
  }, [id]);

  if (!singlepost) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className='singlePostContainer'>
      {/* Post Content */}
      <div className="img">
        <img
          className='image'
          src={`${BaseUrl}/images/${singlepost.image}` || "default-image.png"}
          alt={singlepost.title}
        />
      </div>

      <div className="text">
        <h1>{singlepost.title}</h1>
        <p className="info">
          <a className='author'>{singlepost.user?.fullname || "Unknown"}</a>
          <time>{new Date(singlepost.createdAt).toLocaleString()}</time>
        </p>
        <p className='summary'>{singlepost.desc}</p>
        <h3>Read More</h3>
        <p className="explore_paragraph">
          Lorem ipsum dolor sit amet consectetur adipisicing elit...
        </p>
      </div>

      {/* Comment Form */}
      <hr />
      <h2>Leave comment</h2>
      <form onSubmit={handleSubmit}>
        <div className="commentbox">
          <textarea
            className="textarea"
            placeholder="Write a comment..."
            rows="5"
            cols="100"
            value={comment}
            onChange={(e) => setcomment(e.target.value)}
          ></textarea>
          <button className="submitbtn">Submit</button>
        </div>
      </form>

      {/* Comments */}
      <hr />
      <h2>Comments</h2>
      <div className="comment_sections">
        {singlepost.comments && singlepost.comments.length > 0 ? (
          singlepost.comments.map((comment, index) => (
            <div key={index} className="avtar flex justify-between items-center">
              <div className="flex flex-row items-start gap-2">
                <div className="w-[50px]">
                  <a href="/" className="circle">
                    <img
                      className="rounded-full w-[40px] h-[40px]"
                      src={`${BaseUrl}/images/${comment.userId.profile}`}
                      alt={comment.userId.fullname}
                    />
                  </a>
                </div>
                <div>
                  <h5 className="text-blue-400 font-semibold">{comment.userId.fullname}</h5>
                  <p className="text-white">{comment.comment}</p>
                </div>
              </div>

              {user && user._id === comment.userId._id && (
                <button onClick={() => deleteHandle(comment._id)}>
                  <Trash className="text-red-500 cursor-pointer" />
                </button>
              )}
            </div>
          ))
        ) : (
          <p>No comments yet.</p>
        )}
      </div>
    </div>
  );
};

export default Blogpost;
