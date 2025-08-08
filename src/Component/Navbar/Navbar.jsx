import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Circle from './Circle';
import { Menu, X } from 'lucide-react'; 

const Navbar = ({ setAuthMode }) => {
  const user = useSelector((state) => state.auth.user);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-[999] flex justify-center items-center h-[45px] bg-[#252828]">
        <div className="flex justify-between items-center w-full max-w-[1100px] h-full mx-auto px-4">
          <h2 className="text-[1.8rem] text-[#2c7dd4]">
            <Link to="/">B🅛🅞🅖</Link>
          </h2>

          {user ? (
            <div className="flex items-center gap-3">
              <h1 className="text-white capitalize">{user.fullname}</h1>
              <Circle setAuthMode={setAuthMode} />
            </div>
          ) : (
            <>
              {/* Desktop Buttons */}
              <div className="hidden sm:flex gap-2">
                <button
                  className="w-[100px] py-2 rounded font-semibold bg-white shadow transition duration-300 hover:bg-[#6855E0] hover:text-white"
                  onClick={() => setAuthMode('login')}
                >
                  SignIn
                </button>
                <button
                  className="w-[100px] py-2 rounded font-semibold bg-[#6855E0] text-white shadow transition duration-300 hover:bg-[#4b39c4]"
                  onClick={() => setAuthMode('signup')}
                >
                  SignUp
                </button>
              </div>

              {/* Mobile Menu Icon */}
              <div className="sm:hidden flex items-center">
                <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
                  {isMobileMenuOpen ? <X color="#fff" size={28} /> : <Menu color="#fff" size={28} />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sliding Menu */}
      {!user && isMobileMenuOpen && (
        <div className="fixed top-[45px] right-0 w-[200px] h-auto bg-[#252828] z-[998] flex flex-col items-center py-4 shadow-lg sm:hidden transition-transform duration-300">
          <button
            className="w-[150px] py-2 mb-3 rounded font-semibold bg-white shadow transition duration-300 hover:bg-[#6855E0] hover:text-white"
            onClick={() => {
              setAuthMode('login');
              setMobileMenuOpen(false);
            }}
          >
            SignIn
          </button>
          <button
            className="w-[150px] py-2 rounded font-semibold bg-[#6855E0] text-white shadow transition duration-300 hover:bg-[#4b39c4]"
            onClick={() => {
              setAuthMode('signup');
              setMobileMenuOpen(false);
            }}
          >
            SignUp
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
