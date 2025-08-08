import React from 'react';
import { useSelector } from 'react-redux';
import { BaseUrl } from "../../Service/api";

const Comment = () => {
  const userPosts = useSelector((state) => state.userPost.userPost || []);
//   console.log(userPosts, "this  is userpost ");

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>User's Posts with Comments</h2>
      <table className="min-w-full table-auto border border-gray-300 rounded-md shadow-sm">
        <thead>
          <tr className="bg-gray-100 text-left text-sm text-gray-700">
            <th className="p-3 border text-center">Image</th>
            <th className="p-3 border text-center">Created Date</th>
            <th className="p-3 border text-center">Total comment</th>
          </tr>
        </thead>
        <tbody>
          {userPosts.map((post) => (
            <tr key={post._id} className="text-sm hover:bg-gray-50">
              <td className="p-3 border">
                <div className="flex items-center justify-center">
                  <img
                    className="w-12 h-12 object-cover rounded-full"
                    src={post.image ? `${BaseUrl}/images/${post.image}` : "default-image.png"}
                    alt={post.title}
                  />
                </div>
              </td>
              <td className="p-3 border text-center">
                {new Date(post.createdAt).toLocaleString()}
              </td>
              <td className="p-3 border text-center">
                {post.comments?.length || 0}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Comment;
