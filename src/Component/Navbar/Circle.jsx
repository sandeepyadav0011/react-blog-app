import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BaseUrl } from '../../Service/api';
import { RemoveUser } from '../../Redux/AuthSlice';

export default function Circle({ setAuthMode }) {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768); // <768 = mobile/tablet
  const menuRef = useRef(null);
  const user = useSelector((state) => state.auth?.user || {});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const toggleMenu = () => setOpen(!open);
  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(RemoveUser());
    setAuthMode("login");
  };

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Detect screen resize for mobile/desktop
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <img
        src={user?.profile ? `${BaseUrl}/images/${user.profile}` : '/default-avatar.jpg'}
        alt={user?.name || 'User Avatar'}
        onClick={toggleMenu}
        className="w-10 h-10 rounded-full border-2 border-white cursor-pointer shadow-md object-cover"
      />

      {open && (
        <div className="absolute right-0 mt-2 w-52 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-1 text-sm text-gray-700">

            {/* Desktop dropdown  and mobile dropdown*/}
            {!isMobile ? (
              <>
                <button
                  onClick={() => handleNavigate(`/Createblog/`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  Create Blog
                </button>
                <button
                  onClick={() => handleNavigate(`/profile/allpost/${user?.id || ''}`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left text-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavigate(`/profile/allpost/${user?.id || ''}`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  My Post
                </button>
                <button
                  onClick={() => handleNavigate(`/profile/Createblog/`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  Create Post
                </button>
                <button
                  onClick={() => handleNavigate(`/profile/allcomments`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  All Comments
                </button>
                <button
                  onClick={() => handleNavigate(`/profile/allviewers`)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  All Viewers
                </button>
                <button
                  onClick={handleLogout}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left text-red-500"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
