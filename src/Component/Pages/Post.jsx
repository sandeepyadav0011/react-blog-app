import React, { useEffect, useState } from 'react'
import '../style/post.css'
import { useParams } from 'react-router-dom'
import { get, BaseUrl } from '../../Service/api';
function Post() {

  const { id } = useParams();
  // console.log(id);
  const [singlepost, setSinglepost] = useState(null)
// console.log("singlepost", singlepost)



  const singlePost = async (id) => {
    try {
      const response = await get(`/api/singlepost/${id}`);
      const data = response.data;
      setSinglepost(data.post)
      // console.log("this is data", data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (id) {
      singlePost(id);
    }
      
  }, [id]);

  if (!singlepost) {
    return <div>Loading...</div>;
  }
  return (
    <>

      <div className='singlePostContainer'>
        <div className="img" >
          <img className='image' src= {`${BaseUrl}/images/${singlepost.image}` || "default-image.png"} alt={singlepost.title} />
        </div>
        <div className="text">
          <h2>{singlepost.title}</h2>
          <p className="info">
            <a className='author'>sandeep </a>
            <time>{new Date(singlepost.createdAt).toLocaleString()}</time>
          </p>
          <p className='summary'>{singlepost.desc}</p>
          <h3>Read More</h3>
          <p className="explore_paragraph">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Earum perferendis et exercitationem temporibus tempore pariatur, veniam dolore aliquam enim, dolor quas!</p>
        </div>
        <hr />
        <h2>Leave comment</h2>
        <form action="">
          <div className="commentbox">
            <textarea
              className="textarea"
              placeholder="comment"
              rows="5" cols="100"
            ></textarea>
            <button>Submit</button>
          </div>
        </form>
        <hr />
        <h3>Comments</h3>
        <div className="comment_sections">
           {/* Display comments if available */}
           {singlepost.comments && singlepost.comments.length > 0 ? (
            singlepost.comments.map((comment, index) => (
              <div key={index} className="avtar">
                <a href="/" className="circle">
                  <img src={`${BaseUrl}/images/${comment.userId.profile}`} alt={comment.author} />
                </a>
                <div>
                  <h5>{comment.userId.fullname}</h5>
                  <p>{comment.comment}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No comments yet.</p>
          )}

        </div>
      </div>
    </>

  )
}

export default Post