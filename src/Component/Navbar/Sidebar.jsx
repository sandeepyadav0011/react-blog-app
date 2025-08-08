import React from "react";
import { UserCircle2, FileText, PencilLine, Eye, MessageCircle } from "lucide-react";
import { Link } from 'react-router-dom';
import { BaseUrl } from '../../Service/api';
import { useSelector } from "react-redux";

const Sidebar = () => {
  const user = useSelector((state) => state.auth?.user || {});

  return (
    <aside className="w-full sm:w-64 sm:fixed bg-white shadow-md rounded-2xl p-4 sm:h-[450px] mt-4 sm:mt-[30px] flex flex-col justify-center items-center gap-6">
      {/* Profile Section */}
      <div className="flex flex-col items-center gap-2">
        <img
          src={user?.profile ? `${BaseUrl}/images/${user.profile}` : '/default-avatar.jpg'}
          alt={user?.name || 'User Avatar'}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-blue-500 object-cover"
        />
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 capitalize">
          {user.fullname}
        </h2>
      </div>

      {/* Menu Section */}
      <ul className="w-full mt-4 space-y-4">
        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-100 transition">
          <FileText className="text-blue-500" />
          <Link to="/profile/allpost" className="text-gray-700 font-medium">
           My Post
          </Link>
        </li>
        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-100 transition">
          <PencilLine className="text-green-500" />
          <Link to="/profile/createblog" className="text-gray-700 font-medium">
            Create Blog
          </Link>
        </li>
        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-100 transition">
          <Eye className="text-purple-500" />
          <Link to="/profile/allviewers" className="text-gray-700 font-medium">
            Total Viewers
          </Link>
        </li>
        <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-100 transition">
          <MessageCircle className="text-pink-500" />
          <Link to="/profile/allcomments" className="text-gray-700 font-medium">
            Total Comment
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
